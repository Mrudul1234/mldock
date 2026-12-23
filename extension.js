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

function activate(context) {
  let panel;
  let lastEditor = vscode.window.activeTextEditor;
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(e => { if (e) lastEditor = e; }),
    vscode.commands.registerCommand('mldock.open', () => {
      if (panel) return panel.reveal();
      const column = vscode.window.activeTextEditor ? vscode.ViewColumn.Beside : vscode.ViewColumn.Active;
      panel = vscode.window.createWebviewPanel('mldock', 'MLDock', column, { enableScripts: true, retainContextWhenHidden: true });
      panel.iconPath = vscode.Uri.file(path.join(__dirname, 'toolbar.png'));
      panel.webview.html = html(context.globalState.get('saved', []));
      panel.onDidDispose(() => { panel = undefined; });
      panel.webview.onDidReceiveMessage(async m => {
        if (m.type === 'copy') await vscode.env.clipboard.writeText(m.code);
        if (m.type === 'saved') await context.globalState.update('saved', m.saved);
        if (m.type === 'insert') {
          if (!lastEditor || lastEditor.document.isClosed) {
            const doc = await vscode.workspace.openTextDocument({ language: 'python', content: m.code + '\n' });
            lastEditor = await vscode.window.showTextDocument(doc, vscode.ViewColumn.One);
            return;
          }
          const editor = await vscode.window.showTextDocument(lastEditor.document, lastEditor.viewColumn);
          await editor.edit(b => b.replace(editor.selection, m.code + '\n'));
        }
      });
    })
  );
}

module.exports = { activate };
