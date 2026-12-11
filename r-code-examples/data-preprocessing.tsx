export default function DataPreprocessing() {
  const code = `# Load required libraries
library(tidyverse)
library(caret)
library(mice)
library(naniar)

# Load the healthcare dataset
healthcare_data <- read.csv("healthcare_dataset.csv")

# Display the structure of the dataset
str(healthcare_data)

# Summary statistics
summary(healthcare_data)

# Check for missing values
missing_values <- colSums(is.na(healthcare_data))
print(missing_values)

# Visualize missing data patterns
gg_miss_var(healthcare_data)

# Impute missing values using MICE (Multivariate Imputation by Chained Equations)
imputation_model <- mice(healthcare_data, m=5, method='pmm', seed=123)
healthcare_data_imputed <- complete(imputation_model)

# Check if imputation was successful
sum(is.na(healthcare_data_imputed))

# Feature engineering
# Create age groups
healthcare_data_imputed$age_group <- cut(healthcare_data_imputed$age, 
                                         breaks=c(0, 18, 35, 50, 65, 100), 
                                         labels=c("0-18", "19-35", "36-50", "51-65", "65+"))

# Calculate BMI from height and weight if available
if("weight_kg" %in% colnames(healthcare_data_imputed) && "height_cm" %in% colnames(healthcare_data_imputed)) {
  healthcare_data_imputed$bmi <- healthcare_data_imputed$weight_kg / ((healthcare_data_imputed$height_cm/100)^2)
  
  # Create BMI categories
  healthcare_data_imputed$bmi_category <- cut(healthcare_data_imputed$bmi, 
                                             breaks=c(0, 18.5, 25, 30, 100), 
                                             labels=c("Underweight", "Normal", "Overweight", "Obese"))
}

# Create a risk score based on multiple factors
healthcare_data_imputed$risk_score <- 0

# Add points for age
healthcare_data_imputed$risk_score <- healthcare_data_imputed$risk_score + 
  ifelse(healthcare_data_imputed$age > 65, 3, 
         ifelse(healthcare_data_imputed$age > 50, 2, 
                ifelse(healthcare_data_imputed$age > 35, 1, 0)))

# Add points for high blood pressure if available
if("systolic_bp" %in% colnames(healthcare_data_imputed)) {
  healthcare_data_imputed$risk_score <- healthcare_data_imputed$risk_score + 
    ifelse(healthcare_data_imputed$systolic_bp > 140, 2, 
           ifelse(healthcare_data_imputed$systolic_bp > 120, 1, 0))
}

# Add points for diabetes if available
if("diabetes" %in% colnames(healthcare_data_imputed)) {
  healthcare_data_imputed$risk_score <- healthcare_data_imputed$risk_score + 
    ifelse(healthcare_data_imputed$diabetes == TRUE, 2, 0)
}

# Add points for smoking if available
if("smoking_status" %in% colnames(healthcare_data_imputed)) {
  healthcare_data_imputed$risk_score <- healthcare_data_imputed$risk_score + 
    ifelse(healthcare_data_imputed$smoking_status == "Current", 3, 
           ifelse(healthcare_data_imputed$smoking_status == "Former", 1, 0))
}

# Create risk categories
healthcare_data_imputed$risk_category <- cut(healthcare_data_imputed$risk_score, 
                                            breaks=c(-1, 2, 5, 10), 
                                            labels=c("Low", "Medium", "High"))

# Normalize numerical features
preproc_params <- preProcess(healthcare_data_imputed[, sapply(healthcare_data_imputed, is.numeric)], 
                             method = c("center", "scale"))
healthcare_data_normalized <- predict(preproc_params, healthcare_data_imputed)

# Split data into training and testing sets
set.seed(123)
train_index <- createDataPartition(healthcare_data_normalized$risk_category, p = 0.8, list = FALSE)
train_data <- healthcare_data_normalized[train_index, ]
test_data <- healthcare_data_normalized[-train_index, ]

# Save processed datasets
write.csv(healthcare_data_imputed, "healthcare_data_processed.csv", row.names = FALSE)
write.csv(train_data, "healthcare_train_data.csv", row.names = FALSE)
write.csv(test_data, "healthcare_test_data.csv", row.names = FALSE)

# Print summary of processed data
cat("Data preprocessing complete. Final dataset has", nrow(healthcare_data_imputed), 
    "rows and", ncol(healthcare_data_imputed), "columns.\\n")
cat("Training set:", nrow(train_data), "samples\\n")
cat("Testing set:", nrow(test_data), "samples\\n")`

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Data Preprocessing in R</h2>
      <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
