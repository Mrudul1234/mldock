<p align="center"><img src="images/logo.png" alt="MLDock logo" width="180"></p>

<h1 align="center">MLDock: Machine Learning Snippets for Python</h1>

<p align="center"><b>200 searchable, ready-to-use snippets for data science, inside VS Code.</b><br>
Search. Open. Insert.</p>

<p align="center">
<a href="#demo">Demo</a> ·
<a href="#quick-start">Quick start</a> ·
<a href="#how-it-works">How it works</a> ·
<a href="#what-is-inside">What is inside</a> ·
<a href="#troubleshooting">Troubleshooting</a>
</p>

<p align="center">
<img src="https://img.shields.io/badge/snippets-200-646EFB" alt="200 snippets">
<img src="https://img.shields.io/badge/python-pandas%20%7C%20NumPy%20%7C%20scikit--learn-161D44" alt="Python, pandas, NumPy, scikit-learn">
<img src="https://img.shields.io/badge/price-free-brightgreen" alt="Free">
<img src="https://img.shields.io/badge/licence-MIT-lightgrey" alt="MIT licence">
</p>

## Demo

![Typing clean in MLDock, opening Fill missing (NumPy arrays), pressing Insert, and the code appearing in a Jupyter notebook cell](images/demo.gif)

In under 10 seconds:

1. Type the nickname `clean` in the search bar.
2. Open **Fill missing (NumPy arrays)**.
3. Press **Insert**.
4. The code appears at your cursor, here in a Jupyter notebook cell.

## Why MLDock?

- **Find code by plain words.** Type `clean`, `split` or `random forest`.
- **One click to insert** at your cursor, or copy it.
- **Save favourites** and reopen them under **Saved**.
- **Docs link** on each snippet opens a search of the library documentation.
- **Private.** MLDock sends no data anywhere and does not read your dataset.

## Quick start

1. Open the Extensions view (`Ctrl+Shift+X`, Mac `Cmd+Shift+X`), search **MLDock** and press **Install**.
2. Click the **book** icon at the top right of the editor, or run **MLDock: Open** from the Command Palette (`Ctrl+Shift+P`, Mac `Cmd+Shift+P`).
3. Search, open a snippet and press **Insert**. See [How it works](#how-it-works).

To run the snippets you need [Python](https://www.python.org/downloads/) and the basic libraries:

```bash
pip install pandas numpy scikit-learn matplotlib seaborn
```

Some snippets also need `xgboost`, `lightgbm`, `catboost`, `imbalanced-learn`, `optuna`, `shap`, `umap-learn`, `mlxtend` or `tensorflow`. Install one when you see `ModuleNotFoundError`.

## How it works

### 1. Open MLDock

Open the Python file or notebook you are working in and click where the code should go. Then click the **book** icon or run **MLDock: Open**. You get a search bar, category buttons and the snippet list.

![MLDock main screen with search bar, categories and snippet list](images/overview.png)

### 2. Type a snippet nickname

A nickname is a short, plain word for what you want to do. You do not need the function name or the full snippet title. The list updates as you type.

![Searching for random forest](images/search.png)

| Nickname | You get |
|---|---|
| `clean` | Duplicates, missing values, wrong types |
| `split` | Train/test split and cross-validation folds |
| `scale`, `encode` | Number scaling, text-to-number encoding |
| `random forest`, `xgb`, `svm`, `knn` | Code using that model |
| `tune`, `plot`, `evaluate` | Tuning, charts, scores |

You can also browse with the category buttons, or press **Saved** to see your bookmarks. The full list is in [SNIPPETS.md](SNIPPETS.md).

### 3. Open a snippet

Click a title to expand it. You see its tags and the code, so you can read it before you add it. In the demo, **Fill missing (NumPy arrays)** has the tags `preprocess`, `missing`, `null`, `nan`, `numpy`, `clean` and `impute`.

![An opened snippet with Insert, bookmark, copy and Docs buttons](images/code.png)

| Button | What it does |
|---|---|
| Insert | Writes the code into your open file or notebook cell at the cursor. Creates a new Python file only if none is open |
| Copy icon | Copies the code |
| Bookmark icon | Saves the snippet under **Saved** |
| Docs | Searches the library documentation in your browser |

### 4. Insert the code

Press **Insert**. This is what the demo adds:

```python
import numpy as np
med = np.nanmedian(X_train, axis=0)
X_train = np.where(np.isnan(X_train), med, X_train)
X_test = np.where(np.isnan(X_test), med, X_test)
```

| Line | What it does |
|---|---|
| `med = ...` | Finds the median of each column in the training data, ignoring missing values |
| `X_train = ...` | Fills gaps in the training data with those medians |
| `X_test = ...` | Fills gaps in the test data with the **same** medians, so nothing is learned from the test data |

### 5. Run it

MLDock only adds the code. You run it. This snippet needs `X_train` and `X_test` to exist and to hold numbers only. To try it, run this first:

```python
import numpy as np
from sklearn.model_selection import train_test_split

X = np.array([[1, 10], [2, np.nan], [np.nan, 30], [4, 40], [5, 50]])
X_train, X_test = train_test_split(X, test_size=0.4, random_state=42)
```

Then run the inserted snippet. `np.isnan(X_train).sum()` should now print `0`.

## What is inside

| Category | What it is for | Snippets |
|---|---|---|
| Preprocessing | Load, clean, fill gaps, scale and split data | 41 |
| Classification | Predict a category | 25 |
| Feature engineering | Create or choose model inputs | 23 |
| EDA | Summaries and charts | 22 |
| Regression | Predict a number | 20 |
| Unsupervised | Clusters, patterns and unusual rows | 20 |
| Evaluation | Measure model quality | 18 |
| Tuning | Search for better settings | 13 |
| Postprocessing | Adjust and export predictions | 9 |
| Ensemble | Combine models | 6 |
| Workflow | Save models and repeat results | 3 |

## Your first model

Put `data.csv` next to a new file `main.py`. It needs a `target` column holding categories.

```python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder

df = pd.read_csv('data.csv').drop_duplicates().dropna(subset=['target'])
X, y = df.drop(columns='target'), df['target']
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

num_cols = X.select_dtypes('number').columns
cat_cols = X.columns.difference(num_cols)
prep = ColumnTransformer([
    ('num', SimpleImputer(strategy='median'), num_cols),
    ('cat', make_pipeline(SimpleImputer(strategy='most_frequent'),
                          OneHotEncoder(handle_unknown='ignore')), cat_cols),
])

model = make_pipeline(prep, RandomForestClassifier(n_estimators=300, random_state=42))
model.fit(X_train, y_train)
print(classification_report(y_test, model.predict(X_test)))
```

## Names used in snippets

| Name | Meaning |
|---|---|
| `df` | Your table of data |
| `target` | The column to predict |
| `X` / `y` | Inputs / answers |
| `X_train`, `y_train` | Training data |
| `X_test`, `y_test` | Data kept aside for checking |
| `X_train_s` | Scaled training data (run a scaler snippet first) |
| `num_cols`, `cat_cols` | Number columns / text columns |

## Troubleshooting

| Problem | Fix |
|---|---|
| No book icon | Open a file first, or run **MLDock: Open** |
| `ModuleNotFoundError` | `pip install` the missing library |
| `NameError` | Run the earlier step that creates that name |
| `could not convert string to float` | Encode text columns, as in the example above |
| Nothing found | Try a shorter word, or press **All** |

## FAQ

**Does MLDock run my code?** No. It only gives you code.

**Is it good for beginners?** Yes. Snippets are short, and the example above shows how they fit together.

## Feedback

Found a bug or want a snippet? [Open an issue](https://github.com/Mrudul1234/mldock/issues).

## Licence

MIT. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).