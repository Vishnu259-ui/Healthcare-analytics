export default function ModelTraining() {
  const code = `# Load required libraries
library(tidyverse)
library(caret)
library(randomForest)
library(xgboost)
library(glmnet)
library(pROC)

# Load the preprocessed training and testing data
train_data <- read.csv("healthcare_train_data.csv")
test_data <- read.csv("healthcare_test_data.csv")

# Define the outcome variable and predictors
# For this example, we'll predict readmission risk
outcome_var <- "readmission_risk"  # This could be binary (TRUE/FALSE) or categorical (Low/Medium/High)

# Remove any non-predictor columns
exclude_cols <- c("patient_id", "admission_date", "discharge_date", outcome_var)
predictor_cols <- setdiff(names(train_data), exclude_cols)

# Create training control for cross-validation
train_control <- trainControl(
  method = "cv",
  number = 5,
  classProbs = TRUE,
  summaryFunction = twoClassSummary,
  verboseIter = TRUE
)

# Train logistic regression model
set.seed(123)
logistic_model <- train(
  x = train_data[, predictor_cols],
  y = train_data[[outcome_var]],
  method = "glm",
  family = "binomial",
  trControl = train_control,
  metric = "ROC"
)

# Train random forest model
set.seed(123)
rf_model <- train(
  x = train_data[, predictor_cols],
  y = train_data[[outcome_var]],
  method = "rf",
  trControl = train_control,
  metric = "ROC",
  importance = TRUE,
  ntree = 500
)

# Train XGBoost model
set.seed(123)
xgb_model <- train(
  x = train_data[, predictor_cols],
  y = train_data[[outcome_var]],
  method = "xgbTree",
  trControl = train_control,
  metric = "ROC",
  tuneLength = 5
)

# Compare model performance
model_list <- list(
  LogisticRegression = logistic_model,
  RandomForest = rf_model,
  XGBoost = xgb_model
)

model_results <- resamples(model_list)
summary(model_results)

# Create comparison plot
bwplot(model_results)

# Select the best model based on ROC
best_model <- model_list[[which.max(sapply(model_list, function(x) max(x$results$ROC)))]]
print(paste("Best model:", names(model_list)[which.max(sapply(model_list, function(x) max(x$results$ROC)))]))

# Make predictions on test data
test_predictions <- predict(best_model, newdata = test_data[, predictor_cols])
test_prob_predictions <- predict(best_model, newdata = test_data[, predictor_cols], type = "prob")

# Evaluate model performance on test data
confusionMatrix(test_predictions, test_data[[outcome_var]])

# Calculate ROC curve and AUC
roc_obj <- roc(test_data[[outcome_var]], test_prob_predictions[, "TRUE"])
auc_value <- auc(roc_obj)
print(paste("AUC:", round(auc_value, 4)))

# Plot ROC curve
plot(roc_obj, main = paste("ROC Curve (AUC =", round(auc_value, 4), ")"))

# Feature importance for the best model
if(names(model_list)[which.max(sapply(model_list, function(x) max(x$results$ROC)))] == "RandomForest") {
  # For Random Forest
  importance_values <- importance(best_model$finalModel)
  varImpPlot(best_model$finalModel, main = "Feature Importance")
} else if(names(model_list)[which.max(sapply(model_list, function(x) max(x$results$ROC)))] == "XGBoost") {
  # For XGBoost
  importance_matrix <- xgb.importance(feature_names = predictor_cols, model = best_model$finalModel)
  xgb.plot.importance(importance_matrix)
} else {
  # For Logistic Regression
  importance_values <- varImp(best_model)
  plot(importance_values, main = "Feature Importance")
}

# Save the best model
saveRDS(best_model, "healthcare_prediction_model.rds")

# Create a simple prediction function for deployment
predict_readmission_risk <- function(patient_data) {
  # Ensure patient_data has all required columns
  missing_cols <- setdiff(predictor_cols, names(patient_data))
  if(length(missing_cols) > 0) {
    stop(paste("Missing columns in patient data:", paste(missing_cols, collapse = ", ")))
  }
  
  # Make prediction
  risk_prob <- predict(best_model, newdata = patient_data, type = "prob")[, "TRUE"]
  risk_class <- predict(best_model, newdata = patient_data)
  
  return(list(
    risk_probability = risk_prob,
    risk_class = risk_class,
    risk_factors = get_top_risk_factors(patient_data, best_model)
  ))
}

# Helper function to identify top risk factors for a patient
get_top_risk_factors <- function(patient_data, model) {
  # This is a simplified example - actual implementation would depend on the model type
  # and would analyze feature contributions for the specific patient
  
  # For demonstration, we'll just return the top 3 features from the model
  if(class(model)[1] == "train" && model$method == "rf") {
    importance_vals <- importance(model$finalModel)
    top_features <- rownames(importance_vals)[order(importance_vals[, "MeanDecreaseGini"], decreasing = TRUE)[1:3]]
  } else {
    importance_vals <- varImp(model)$importance
    top_features <- rownames(importance_vals)[order(importance_vals$Overall, decreasing = TRUE)[1:3]]
  }
  
  return(top_features)
}

# Example usage of the prediction function
new_patient <- data.frame(
  age = 65,
  gender = "Male",
  bmi = 28.5,
  systolic_bp = 145,
  diastolic_bp = 95,
  heart_rate = 88,
  diabetes = TRUE,
  smoking_status = "Former",
  previous_admissions = 2
  # Add other required predictors
)

# Get prediction for the new patient
prediction_result <- predict_readmission_risk(new_patient)
print(paste("Readmission Risk Probability:", round(prediction_result$risk_probability, 4)))
print(paste("Readmission Risk Class:", prediction_result$risk_class))
print("Top Risk Factors:")
print(prediction_result$risk_factors)`

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Model Training in R</h2>
      <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
