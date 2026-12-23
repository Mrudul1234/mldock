# MLDock snippets (200)

## Preprocessing

| Snippet | Nicknames |
|---|---|
| Load CSV | preprocess, pandas, read |
| Remove duplicates | preprocess, clean, cleaning, pandas |
| Drop rows with missing target | preprocess, clean, cleaning, missing, null, nan, pandas |
| Drop mostly empty columns | preprocess, missing, null, nan, pandas, clean |
| Fix data types | preprocess, clean, cleaning, pandas, convert |
| Clean text columns | preprocess, clean, cleaning, pandas, string |
| Train test split | preprocess, split, splitting, pandas, sklearn |
| Fill numbers with median | preprocess, clean, cleaning, missing, null, nan, impute, pandas |
| Fill missing (NumPy arrays) | preprocess, missing, null, nan, numpy, clean, impute |
| SimpleImputer | preprocess, clean, cleaning, missing, null, nan, sklearn, impute |
| KNN imputer | preprocess, clean, cleaning, missing, null, nan, knn, sklearn, impute |
| Clip outliers (IQR) | preprocess, clean, cleaning |
| Standard scaler | preprocess, scale, scaling, normalize, sklearn |
| MinMax scaler | preprocess, scale, scaling, normalize, sklearn |
| Robust scaler | preprocess, scale, scaling, normalize, sklearn, outliers |
| Pipeline for mixed columns | preprocess, clean, cleaning, missing, null, nan, scale, scaling, normalize, encode, encoding, categorical, sklearn, impute, onehot, unknown, unseen |
| K-fold split | preprocess, split, splitting, sklearn, cv |
| Stratified K-fold | preprocess, split, splitting, sklearn, cv |
| Group K-fold | preprocess, split, splitting, pandas, sklearn, leakage |
| Time series split | preprocess, split, splitting, sklearn, temporal |
| Train, validation and test split | preprocess, split, splitting, sklearn |
| Rename and drop columns | preprocess, clean, cleaning, pandas, column, rename |
| Replace bad values | preprocess, clean, cleaning, pandas, numpy |
| Forward fill time series | preprocess, clean, cleaning, missing, null, nan, pandas |
| Power transform | preprocess, scale, scaling, normalize, sklearn, skew |
| Load Excel, JSON or Parquet | preprocess, pandas, read, load |
| Save CSV | preprocess, pandas, export, write |
| Reduce memory | preprocess, clean, cleaning, pandas, downcast, optimize |
| Filter and sample rows | preprocess, pandas, query, select |
| Stratified train test split | preprocess, split, splitting, sklearn |
| Leave one out split | preprocess, split, splitting, sklearn |
| Iterative imputer | preprocess, clean, cleaning, missing, null, nan, sklearn, impute |
| Remove z-score outliers | preprocess, pandas, clean, outliers, zscore |
| Quantile transform | preprocess, scale, scaling, normalize, sklearn |
| Fill categorical with mode | preprocess, clean, cleaning, missing, null, nan, categorical, mode, impute |
| Fill missing with constant | preprocess, clean, cleaning, missing, null, nan, constant, impute |
| Missing indicator | preprocess, clean, cleaning, missing, null, nan, sklearn, indicator, flag |
| Detect invalid values | preprocess, pandas, validation, invalid, clean |
| Group rare categories | preprocess, clean, cleaning, rare, frequency, categorical |
| Drop constant columns | preprocess, clean, cleaning, missing, null, nan, constant, variance |
| Clip to fixed bounds | preprocess, clean, cleaning, pandas, bounds, range, clip |

## EDA

| Snippet | Nicknames |
|---|---|
| Overview | eda, explore, pandas, info |
| Missing value report | eda, explore, missing, null, nan, pandas |
| Class balance | eda, explore, pandas, imbalance |
| Histograms | eda, explore, plot, graph, visualize, pandas, distribution |
| Box plots | eda, explore, plot, graph, visualize, pandas, outliers |
| Correlation heatmap | eda, explore, plot, graph, visualize, pandas |
| Group by and aggregate | eda, explore, pandas, statistics, aggregate |
| Pivot table | eda, explore, pandas |
| Merge and concat | eda, explore, pandas, join |
| Array basics | eda, explore, numpy |
| Filter and choose | eda, explore, numpy, where |
| Value counts and unique | eda, explore, pandas, count |
| Scatter plot | eda, explore, plot, graph, visualize, pandas, relationship |
| Pair plot | eda, explore, plot, graph, visualize, relationship |
| Skew and kurtosis | eda, explore, pandas, distribution |
| Violin plot | eda, explore, plot, graph, visualize, violin, distribution |
| KDE plot | eda, explore, plot, graph, visualize, kde, density, distribution |
| ECDF plot | eda, explore, plot, graph, visualize, ecdf, cumulative, distribution |
| Feature vs target | eda, explore, pandas, target, relationship, analyze |
| Correlation ranking with target | eda, explore, pandas, correlation, features, rank |
| Categorical feature analysis | eda, explore, clean, cleaning, missing, null, nan, pandas, categorical, frequency, count |
| Time series plot | eda, explore, plot, graph, visualize, pandas, time, date, trend |

## Feature engineering

| Snippet | Nicknames |
|---|---|
| Date parts | features, pandas, datetime |
| Log transform | features, pandas, numpy, skew |
| Binning | features, pandas, discretize |
| Polynomial features | features, sklearn, interaction |
| One-hot encoding | features, encode, encoding, categorical, sklearn, unknown, unseen |
| Ordinal encoding | features, encode, encoding, categorical, sklearn, unknown, unseen |
| Label encode target | features, encode, encoding, categorical, sklearn |
| Target encoding | features, encode, encoding, categorical, sklearn |
| TF-IDF | features, encode, encoding, categorical, sklearn, text, nlp |
| Select K best | features, sklearn, feature, selection |
| Recursive feature elimination | features, logreg, logistic regression, sklearn, selection, rfe |
| SMOTE inside pipeline | features, imbalance, oversample |
| Get dummies | features, encode, encoding, categorical, pandas, onehot |
| Frequency encoding | features, clean, cleaning, missing, null, nan, categorical |
| Variance threshold | features, sklearn, selection |
| Drop correlated features | features, numpy, selection, correlation |
| Mutual information | features, pandas, sklearn, selection, importance |
| Lag and rolling features | features, pandas, timeseries |
| Cyclical encoding | features, pandas, numpy, cyclic, cyclical, sin, cos, datetime |
| Ratio features | features, clean, cleaning, pandas, numpy, ratio, division |
| CountVectorizer | features, encode, encoding, categorical, sklearn, text, nlp, bag of words |
| HashingVectorizer | features, encode, encoding, categorical, sklearn, text, hashing, nlp |
| Feature union | features, pca, sklearn, featureunion, combine, transformer |

## Unsupervised

| Snippet | Nicknames |
|---|---|
| KMeans | unsupervised, kmeans, sklearn, cluster |
| Elbow and silhouette | unsupervised, kmeans, sklearn, cluster, choose |
| Hierarchical clustering | unsupervised, sklearn, cluster, agglomerative, dendrogram |
| DBSCAN | unsupervised, sklearn, cluster, density |
| HDBSCAN | unsupervised, sklearn, cluster, density |
| Gaussian mixture | unsupervised, sklearn, cluster, gmm |
| PCA | unsupervised, pca, sklearn, dimensionality, reduction |
| t-SNE | unsupervised, sklearn, dimensionality, visualize |
| UMAP | unsupervised, dimensionality, visualize |
| Isolation forest | unsupervised, sklearn, anomaly, outlier |
| Local outlier factor | unsupervised, sklearn, anomaly |
| One-class SVM | unsupervised, svm, sklearn, anomaly, novelty |
| Association rules | unsupervised, apriori, market, basket |
| Spectral clustering | unsupervised, sklearn, cluster |
| Mean shift | unsupervised, sklearn, cluster |
| NMF | unsupervised, sklearn, dimensionality, topics |
| MiniBatch KMeans | unsupervised, kmeans, sklearn, minibatch, large dataset, cluster |
| OPTICS | unsupervised, sklearn, optics, density, cluster |
| Birch | unsupervised, sklearn, birch, cluster, large data |
| Cluster evaluation metrics | unsupervised, sklearn, cluster, silhouette, davies bouldin |

## Ensemble

| Snippet | Nicknames |
|---|---|
| Voting | ensemble, rf, random forest, logreg, logistic regression, gb, gradient boosting, sklearn, combine |
| Stacking | ensemble, rf, random forest, svm, logreg, logistic regression, sklearn, combine, meta |
| Bagging | ensemble, dt, decision tree, sklearn, bootstrap |
| Voting regressor | ensemble, rf, random forest, ridge, sklearn, combine |
| Stacking regressor | ensemble, rf, random forest, svm, ridge, sklearn, combine, meta |
| AdaBoost regressor | ensemble, adaboost, sklearn, boosting, regression |

## Tuning

| Snippet | Nicknames |
|---|---|
| Cross validation | tuning, sklearn, cv, score |
| Grid search | tuning, tune, hypertune, sklearn |
| Randomized search | tuning, tune, hypertune, sklearn |
| Halving search | tuning, tune, hypertune, sklearn, fast |
| Optuna | tuning, tune, hypertune, rf, random forest, sklearn, bayesian, optimization |
| Tune random forest | tuning, tune, hypertune, rf, random forest, sklearn |
| Tune XGBoost | tuning, tune, hypertune, xgb, xgboost, sklearn |
| Tune SVM | tuning, scale, scaling, normalize, tune, hypertune, svm, sklearn |
| Tune KNN | tuning, tune, hypertune, knn, sklearn |
| Validation curve | tuning, tune, hypertune, plot, graph, visualize, sklearn, overfitting |
| Optuna XGBoost | tuning, tune, hypertune, xgb, xgboost, sklearn, bayesian, optimization |
| Nested cross validation | tuning, tune, hypertune, svm, sklearn, nested cv, validation |
| Tune neural network | tuning, tune, hypertune, nn, neural network, keras |

## Evaluation

| Snippet | Nicknames |
|---|---|
| Confusion matrix | evaluate, metrics, plot, graph, visualize, sklearn, classification |
| ROC and PR curves | evaluate, metrics, plot, graph, visualize, sklearn, auc, binary |
| Regression metrics | evaluate, metrics, sklearn, mae, rmse, r2 |
| Learning curve | evaluate, metrics, plot, graph, visualize, sklearn, overfitting |
| Classification metrics | evaluate, metrics, sklearn, accuracy, f1, auc |
| Cross validate several metrics | evaluate, metrics, pandas, sklearn, cv |
| Residual plot | evaluate, metrics, plot, graph, visualize, sklearn, regression |
| MAPE | evaluate, metrics, sklearn, regression, error |
| Multiclass ROC AUC | evaluate, metrics, sklearn, auc |
| Compare models | evaluate, metrics, rf, random forest, logreg, logistic regression, sklearn, benchmark |
| Balanced accuracy | evaluate, metrics, sklearn, balanced, accuracy, imbalance |
| Matthews correlation coefficient | evaluate, metrics, sklearn, mcc, correlation, classification |
| F-beta score (binary) | evaluate, metrics, sklearn, fbeta, precision, recall |
| Log loss | evaluate, metrics, sklearn, logloss, probability, classification |
| Brier score (binary) | evaluate, metrics, sklearn, brier, calibration, probability |
| Average precision (binary) | evaluate, metrics, sklearn, average precision, pr auc |
| Median absolute error | evaluate, metrics, sklearn, median error, regression |
| Model comparison bar chart | evaluate, metrics, plot, graph, visualize, rf, random forest, logreg, logistic regression, sklearn, benchmark, compare |

## Postprocessing

| Snippet | Nicknames |
|---|---|
| Choose threshold on train data | postprocess, numpy, sklearn, binary, f1, threshold, cutoff |
| Calibrate probabilities | postprocess, sklearn, calibration |
| Permutation importance | postprocess, pandas, sklearn, explain, feature |
| SHAP values | postprocess, explain |
| Submission CSV | postprocess, pandas, predictions, export |
| Clip predictions | postprocess, clean, cleaning, numpy, range |
| Decode predicted labels | postprocess, inverse, labelencoder |
| Calibration plot (binary) | postprocess, plot, graph, visualize, sklearn, calibration, reliability, probability |
| Prediction intervals | postprocess, gb, gradient boosting, sklearn, uncertainty, interval, regression |

## Workflow

| Snippet | Nicknames |
|---|---|
| Save and load model | workflow, joblib, export |
| Set random seed | workflow, numpy, reproducible |
| Keras neural network | workflow, nn, neural network, deep, learning |

## Classification

| Snippet | Nicknames |
|---|---|
| XGBoost early stopping | classify, classification, split, splitting, xgb, xgboost, sklearn, train |
| XGBoost native API | classify, classification, xgb, xgboost, dmatrix |
| Random forest feature importance | classify, classification, rf, random forest, pandas, sklearn, explain |
| Logistic regression coefficients | classify, classification, logreg, logistic regression, sklearn, explain |
| Plot decision tree | classify, classification, plot, graph, visualize, dt, decision tree, sklearn |
| Dummy classifier baseline | classify, classification, sklearn, baseline, dummy, benchmark |
| SGD classifier | classify, classification, scale, scaling, normalize, sklearn, sgd, linear |
| Quadratic discriminant analysis | classify, classification, sklearn, qda, discriminant |
| Balanced random forest | classify, classification, rf, random forest, imbalance, balanced |
| Logistic regression | classify, classification, logreg, logistic regression, sklearn, model |
| KNN classifier | classify, classification, knn, sklearn, model |
| SVM classifier | classify, classification, svm, sklearn, model |
| Gaussian naive Bayes | classify, classification, nb, naive bayes, sklearn, model |
| Multinomial naive Bayes (counts, TF-IDF) | classify, classification, nb, naive bayes, sklearn, model |
| Decision tree classifier | classify, classification, dt, decision tree, sklearn, model |
| Random forest classifier | classify, classification, rf, random forest, sklearn, model, ensemble |
| Extra trees classifier | classify, classification, extra trees, sklearn, model, ensemble |
| AdaBoost classifier | classify, classification, adaboost, sklearn, model, ensemble |
| Gradient boosting classifier | classify, classification, gb, gradient boosting, sklearn, model, ensemble |
| Hist gradient boosting classifier | classify, classification, gb, gradient boosting, sklearn, model, ensemble |
| XGBoost classifier (labels 0..n-1) | classify, classification, xgb, xgboost, sklearn, model, ensemble |
| LightGBM classifier | classify, classification, lgbm, lightgbm, sklearn, model, ensemble |
| CatBoost classifier | classify, classification, catboost, sklearn, model, ensemble |
| LDA | classify, classification, sklearn, model |
| MLP classifier | classify, classification, nn, neural network, sklearn, model |

## Regression

| Snippet | Nicknames |
|---|---|
| Dummy regressor baseline | regression, sklearn, baseline, dummy, benchmark |
| Poisson regressor (target >= 0) | regression, sklearn, poisson, count |
| Quantile regressor | regression, sklearn, quantile, percentile |
| Tweedie regressor (target >= 0) | regression, sklearn, tweedie, distribution |
| Linear regression | regression, linreg, linear regression, sklearn, model |
| Ridge | regression, ridge, sklearn, model |
| Lasso | regression, lasso, sklearn, model |
| ElasticNet | regression, elasticnet, sklearn, model |
| Bayesian ridge | regression, ridge, sklearn, model |
| Huber regressor | regression, sklearn, model, robust, outlier |
| KNN regressor | regression, knn, sklearn, model |
| SVR | regression, svm, sklearn, model |
| Decision tree regressor | regression, dt, decision tree, sklearn, model |
| Random forest regressor | regression, rf, random forest, sklearn, model, ensemble |
| Gradient boosting regressor | regression, gb, gradient boosting, sklearn, model, ensemble |
| Hist gradient boosting regressor | regression, gb, gradient boosting, sklearn, model, ensemble |
| XGBoost regressor | regression, xgb, xgboost, sklearn, model, ensemble |
| LightGBM regressor | regression, lgbm, lightgbm, sklearn, model, ensemble |
| CatBoost regressor | regression, catboost, sklearn, model, ensemble |
| MLP regressor | regression, nn, neural network, sklearn, model |
