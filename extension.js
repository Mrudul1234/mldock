const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

function html(saved) {
  const nonce = require('crypto').randomBytes(16).toString('hex');
  const json = JSON.stringify(saved).replace(/</g, '\\u003c');
  return fs.readFileSync(path.join(__dirname, 'mldock.html'), 'utf8')
    .split('__NONCE__').join(nonce)
    .replace('/*SAVED*/[]', () => json);
}

const usable = e => e && e.document.uri.scheme !== 'output';
const tabUri = t => t.input instanceof vscode.TabInputText ? t.input.uri : undefined;

// Returns an editor for a file that is already open; never opens a second copy.
async function findEditor(last) {
  const visible = vscode.window.visibleTextEditors.filter(usable);
  const show = (doc, column) => vscode.window.showTextDocument(doc, column);
  if (last && !last.document.isClosed) {
    const same = visible.filter(e => e.document === last.document);
    const hit = same.find(e => e.viewColumn === last.viewColumn) || same[0];
    if (hit) return show(hit.document, hit.viewColumn);
    const uri = last.document.uri.toString();
    const group = vscode.window.tabGroups.all.find(g => g.tabs.some(t => String(tabUri(t)) === uri));
    if (group) return show(last.document, group.viewColumn);
  }
  if (visible.length) return show(visible[0].document, visible[0].viewColumn);
  for (const group of vscode.window.tabGroups.all) {
    const uri = group.tabs.map(tabUri).find(Boolean);
    if (uri) return show(await vscode.workspace.openTextDocument(uri), group.viewColumn);
  }
}

async function insert(code, last) {
  let editor = await findEditor(last);
  if (!editor) {
    const doc = await vscode.workspace.openTextDocument({ language: 'python' });
    editor = await vscode.window.showTextDocument(doc, vscode.ViewColumn.One);
  }
  let range = editor.selection;
  let text = code + '\n';
  if (range.isEmpty && range.active.character > 0) {
    const line = editor.document.lineAt(range.active.line);
    if (line.text.trim()) {
      // cursor is inside a line of code: add the snippet below it
      range = new vscode.Range(line.range.end, line.range.end);
      text = '\n' + code;
    }
  }
  // insertSnippet keeps indentation and leaves the cursor after the new code
  await editor.insertSnippet(new vscode.SnippetString().appendText(text), range);
  return editor;
}

function activate(context) {
  let panel;
  let last = usable(vscode.window.activeTextEditor) ? vscode.window.activeTextEditor : undefined;
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(e => { if (usable(e)) last = e; }),
    vscode.commands.registerCommand('mldock.open', () => {
      if (panel) return panel.reveal();
      const column = vscode.window.activeTextEditor ? vscode.ViewColumn.Beside : vscode.ViewColumn.Active;
      panel = vscode.window.createWebviewPanel('mldock', 'MLDock', column, { enableScripts: true, retainContextWhenHidden: true });
      const icon = name => vscode.Uri.file(path.join(__dirname, 'media', name));
      panel.iconPath = { light: icon('book-light.svg'), dark: icon('book-dark.svg') };
      panel.webview.html = html(context.globalState.get('saved', []));
      panel.onDidDispose(() => { panel = undefined; });
      panel.webview.onDidReceiveMessage(async m => {
        if (m.type === 'copy') await vscode.env.clipboard.writeText(m.code);
        if (m.type === 'saved') await context.globalState.update('saved', m.saved);
        if (m.type === 'insert') last = await insert(m.code, last);
      });
    })
  );
}

module.exports = { activate };
