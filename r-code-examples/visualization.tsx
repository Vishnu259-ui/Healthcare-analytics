export default function Visualization() {
  const code = `# Load required libraries
library(tidyverse)
library(ggplot2)
library(plotly)
library(corrplot)
library(viridis)
library(gridExtra)

# Load the processed healthcare dataset
healthcare_data <- read.csv("healthcare_data_processed.csv")

# 1. Distribution of patient ages
age_plot <- ggplot(healthcare_data, aes(x = age)) +
  geom_histogram(bins = 30, fill = "#69b3a2", color = "white", alpha = 0.7) +
  geom_density(alpha = 0.2, fill = "#404080") +
  labs(title = "Distribution of Patient Ages",
       x = "Age",
       y = "Count") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"))

# 2. Distribution by gender
gender_plot <- ggplot(healthcare_data, aes(x = gender, fill = gender)) +
  geom_bar() +
  scale_fill_manual(values = c("Male" = "#1F77B4", "Female" = "#FF7F0E", "Other" = "#2CA02C")) +
  labs(title = "Patient Distribution by Gender",
       x = "Gender",
       y = "Count") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"),
        legend.position = "none")

# 3. Risk category distribution
risk_plot <- ggplot(healthcare_data, aes(x = risk_category, fill = risk_category)) +
  geom_bar() +
  scale_fill_manual(values = c("Low" = "#2CA02C", "Medium" = "#FF7F0E", "High" = "#D62728")) +
  labs(title = "Distribution of Risk Categories",
       x = "Risk Category",
       y = "Count") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"),
        legend.position = "none")

# 4. BMI distribution by risk category
bmi_plot <- ggplot(healthcare_data, aes(x = risk_category, y = bmi, fill = risk_category)) +
  geom_boxplot(alpha = 0.7) +
  scale_fill_manual(values = c("Low" = "#2CA02C", "Medium" = "#FF7F0E", "High" = "#D62728")) +
  labs(title = "BMI Distribution by Risk Category",
       x = "Risk Category",
       y = "BMI") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"),
        legend.position = "none")

# 5. Blood pressure by risk category
bp_plot <- ggplot(healthcare_data, aes(x = systolic_bp, y = diastolic_bp, color = risk_category)) +
  geom_point(alpha = 0.6) +
  scale_color_manual(values = c("Low" = "#2CA02C", "Medium" = "#FF7F0E", "High" = "#D62728")) +
  labs(title = "Blood Pressure by Risk Category",
       x = "Systolic BP",
       y = "Diastolic BP") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"))

# 6. Correlation matrix of numerical variables
numeric_cols <- healthcare_data %>% 
  select_if(is.numeric) %>%
  select(-patient_id) # Remove ID column if present

# Calculate correlation matrix
cor_matrix <- cor(numeric_cols, use = "complete.obs")

# Create correlation plot
cor_plot <- corrplot(cor_matrix, method = "circle", type = "upper", 
         tl.col = "black", tl.srt = 45, addCoef.col = "black", 
         col = colorRampPalette(c("#D73027", "#FFFFFF", "#1A9850"))(200),
         title = "Correlation Matrix of Numerical Variables",
         mar = c(0, 0, 1, 0))

# 7. Age distribution by readmission status
readmission_age_plot <- ggplot(healthcare_data, aes(x = age, fill = readmission)) +
  geom_histogram(bins = 30, position = "dodge", alpha = 0.7) +
  scale_fill_manual(values = c("TRUE" = "#D62728", "FALSE" = "#2CA02C")) +
  labs(title = "Age Distribution by Readmission Status",
       x = "Age",
       y = "Count",
       fill = "Readmitted") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"))

# 8. Length of stay distribution
los_plot <- ggplot(healthcare_data, aes(x = length_of_stay)) +
  geom_histogram(bins = 20, fill = "#69b3a2", color = "white", alpha = 0.7) +
  labs(title = "Distribution of Length of Stay",
       x = "Days",
       y = "Count") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"))

# 9. Risk factors heatmap
# First, prepare the data
risk_factors <- healthcare_data %>%
  select(age_group, gender, bmi_category, diabetes, hypertension, smoking_status, risk_category) %>%
  group_by(age_group, gender, bmi_category) %>%
  summarise(high_risk_pct = mean(risk_category == "High") * 100) %>%
  ungroup()

# Create the heatmap
heatmap_plot <- ggplot(risk_factors, aes(x = bmi_category, y = age_group, fill = high_risk_pct)) +
  geom_tile() +
  facet_wrap(~ gender) +
  scale_fill_viridis(option = "plasma", name = "% High Risk") +
  labs(title = "Risk Factor Heatmap",
       x = "BMI Category",
       y = "Age Group") +
  theme_minimal() +
  theme(plot.title = element_text(hjust = 0.5, face = "bold"),
        axis.text.x = element_text(angle = 45, hjust = 1))

# 10. Outcome prediction accuracy
# Assuming we have actual and predicted outcomes in the dataset
if(all(c("actual_outcome", "predicted_outcome") %in% colnames(healthcare_data))) {
  # Create confusion matrix data
  conf_matrix <- table(healthcare_data$actual_outcome, healthcare_data$predicted_outcome)
  
  # Convert to data frame for plotting
  conf_df <- as.data.frame(conf_matrix)
  names(conf_df) <- c("Actual", "Predicted", "Frequency")
  
  # Create heatmap
  accuracy_plot <- ggplot(conf_df, aes(x = Predicted, y = Actual, fill = Frequency)) +
    geom_tile() +
    geom_text(aes(label = Frequency), color = "white", size = 4) +
    scale_fill_viridis(option = "viridis") +
    labs(title = "Confusion Matrix: Actual vs Predicted Outcomes",
         x = "Predicted Outcome",
         y = "Actual Outcome") +
    theme_minimal() +
    theme(plot.title = element_text(hjust = 0.5, face = "bold"))
}

# Arrange plots in a grid
grid.arrange(age_plot, gender_plot, risk_plot, bmi_plot, 
             bp_plot, readmission_age_plot, los_plot, heatmap_plot,
             ncol = 2)

# Create interactive plots with plotly
# Interactive age distribution
interactive_age_plot <- ggplotly(age_plot)

# Interactive blood pressure plot
interactive_bp_plot <- ggplotly(bp_plot)

# Interactive risk factors heatmap
interactive_heatmap <- ggplotly(heatmap_plot)

# Display interactive plots
interactive_age_plot
interactive_bp_plot
interactive_heatmap

# Save plots
ggsave("age_distribution.png", age_plot, width = 8, height = 6)
ggsave("gender_distribution.png", gender_plot, width = 8, height = 6)
ggsave("risk_distribution.png", risk_plot, width = 8, height = 6)
ggsave("bmi_by_risk.png", bmi_plot, width = 8, height = 6)
ggsave("bp_by_risk.png", bp_plot, width = 8, height = 6)
ggsave("readmission_by_age.png", readmission_age_plot, width = 8, height = 6)
ggsave("length_of_stay.png", los_plot, width = 8, height = 6)
ggsave("risk_heatmap.png", heatmap_plot, width = 10, height = 8)

# Save interactive plots as HTML
htmlwidgets::saveWidget(interactive_age_plot, "interactive_age_distribution.html")
htmlwidgets::saveWidget(interactive_bp_plot, "interactive_bp_plot.html")
htmlwidgets::saveWidget(interactive_heatmap, "interactive_risk_heatmap.html")`

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Data Visualization in R</h2>
      <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
