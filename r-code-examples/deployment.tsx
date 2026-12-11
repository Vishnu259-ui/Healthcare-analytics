export default function Deployment() {
  const code = `# Deployment Script for Healthcare Predictive Analytics Application
# This script prepares the R application for deployment

# Load required libraries
library(rsconnect)
library(here)

# Set working directory to the project root
setwd(here::here())

# Check for required files
required_files <- c(
  "ui.R",
  "server.R",
  "global.R",
  "data/healthcare_data_processed.csv",
  "models/readmission_model.rds",
  "models/complication_model.rds"
)

missing_files <- required_files[!file.exists(required_files)]

if(length(missing_files) > 0) {
  stop(paste("Missing required files:", paste(missing_files, collapse = ", ")))
}

# Check for required packages and install if missing
required_packages <- c(
  "shiny", 
  "shinydashboard", 
  "plotly", 
  "DT", 
  "dplyr", 
  "randomForest", 
  "xgboost", 
  "caret", 
  "glmnet", 
  "pROC", 
  "viridis", 
  "corrplot"
)

new_packages <- required_packages[!required_packages %in% installed.packages()[,"Package"]]

if(length(new_packages) > 0) {
  install.packages(new_packages)
}

# Create a packrat project for dependency management
if(!dir.exists("packrat")) {
  packrat::init()
}

# Take a snapshot of the current state of the project
packrat::snapshot()

# Configure deployment options
# Option 1: Deploy to shinyapps.io
# Uncomment and fill in your account details to deploy to shinyapps.io

# rsconnect::setAccountInfo(
#   name = "your_account_name",
#   token = "your_token",
#   secret = "your_secret"
# )
# 
# rsconnect::deployApp(
#   appName = "healthcare-predictive-analytics",
#   appTitle = "Healthcare Predictive Analytics",
#   appFiles = c(
#     "ui.R",
#     "server.R",
#     "global.R",
#     "data",
#     "models",
#     "www"
#   ),
#   appPrimaryDoc = "ui.R"
# )

# Option 2: Deploy to Shiny Server
# For deployment to a Shiny Server, simply copy the application directory to the server

# Create a deployment package for Shiny Server
deployment_dir <- "deployment_package"
dir.create(deployment_dir, showWarnings = FALSE)

# Copy necessary files
file.copy("ui.R", file.path(deployment_dir, "ui.R"))
file.copy("server.R", file.path(deployment_dir, "server.R"))
file.copy("global.R", file.path(deployment_dir, "global.R"))

# Create and copy data directory
dir.create(file.path(deployment_dir, "data"), showWarnings = FALSE)
file.copy("data/healthcare_data_processed.csv", 
          file.path(deployment_dir, "data/healthcare_data_processed.csv"))

# Create and copy models directory
dir.create(file.path(deployment_dir, "models"), showWarnings = FALSE)
file.copy("models/readmission_model.rds", 
          file.path(deployment_dir, "models/readmission_model.rds"))
file.copy("models/complication_model.rds", 
          file.path(deployment_dir, "models/complication_model.rds"))

# Create a www directory for static assets if it exists
if(dir.exists("www")) {
  dir.create(file.path(deployment_dir, "www"), showWarnings = FALSE)
  file.copy(list.files("www", full.names = TRUE), 
            file.path(deployment_dir, "www"), 
            recursive = TRUE)
}

# Create a README file with deployment instructions
readme_content <- "# Healthcare Predictive Analytics Application

## Deployment Instructions

### Option 1: Shiny Server
1. Copy the contents of this directory to your Shiny Server's apps directory
2. Ensure the server has all required R packages installed
3. Restart Shiny Server if necessary

### Option 2: RStudio Connect
1. Open the project in RStudio
2. Use the 'Publish' button to deploy to RStudio Connect

### Option 3: shinyapps.io
1. Open the project in RStudio
2. Configure your shinyapps.io account credentials
3. Use the 'Publish' button to deploy to shinyapps.io

## Required R Packages
"

readme_content <- paste0(readme_content, 
                        paste("- ", required_packages, collapse = "\n"))

writeLines(readme_content, file.path(deployment_dir, "README.md"))

# Create a zip file of the deployment package
zip_file <- "healthcare_predictive_analytics_deployment.zip"
zip(zip_file, deployment_dir)

# Print success message
cat(paste0("Deployment package created successfully: ", zip_file, "\n"))
cat("You can now deploy this package to your preferred hosting environment.\n")`

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Deployment Script</h2>
      <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
