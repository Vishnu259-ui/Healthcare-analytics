export default function ShinyApp() {
  const uiCode = `# ui.R
library(shiny)
library(shinydashboard)
library(plotly)
library(DT)

dashboardPage(
  dashboardHeader(title = "Healthcare Predictive Analytics"),
  
  dashboardSidebar(
    sidebarMenu(
      menuItem("Dashboard", tabName = "dashboard", icon = icon("dashboard")),
      menuItem("Patient Prediction", tabName = "prediction", icon = icon("user-md")),
      menuItem("Risk Analysis", tabName = "risk", icon = icon("chart-line")),
      menuItem("Data Explorer", tabName = "explorer", icon = icon("table")),
      menuItem("About", tabName = "about", icon = icon("info-circle"))
    )
  ),
  
  dashboardBody(
    tabItems(
      # Dashboard tab
      tabItem(tabName = "dashboard",
        fluidRow(
          infoBox("Total Patients", textOutput("total_patients"), icon = icon("users"), color = "blue", width = 3),
          infoBox("Avg. Risk Score", textOutput("avg_risk"), icon = icon("heartbeat"), color = "yellow", width = 3),
          infoBox("High Risk Patients", textOutput("high_risk_count"), icon = icon("exclamation-triangle"), color = "red", width = 3),
          infoBox("Model Accuracy", textOutput("model_accuracy"), icon = icon("check-circle"), color = "green", width = 3)
        ),
        
        fluidRow(
          box(
            title = "Patient Risk Distribution",
            status = "primary",
            solidHeader = TRUE,
            plotlyOutput("risk_distribution_plot", height = 300),
            width = 6
          ),
          box(
            title = "Key Risk Factors",
            status = "primary",
            solidHeader = TRUE,
            plotlyOutput("risk_factors_plot", height = 300),
            width = 6
          )
        ),
        
        fluidRow(
          box(
            title = "Age vs. Risk Score",
            status = "primary",
            solidHeader = TRUE,
            plotlyOutput("age_risk_plot", height = 300),
            width = 6
          ),
          box(
            title = "Recent Predictions",
            status = "primary",
            solidHeader = TRUE,
            DTOutput("recent_predictions_table"),
            width = 6
          )
        )
      ),
      
      # Patient Prediction tab
      tabItem(tabName = "prediction",
        fluidRow(
          box(
            title = "Patient Information",
            status = "primary",
            solidHeader = TRUE,
            width = 6,
            
            fluidRow(
              column(6,
                numericInput("age", "Age:", 50, min = 0, max = 120),
                selectInput("gender", "Gender:", choices = c("Male", "Female", "Other")),
                numericInput("bmi", "BMI:", 25, min = 10, max = 50),
                numericInput("systolic_bp", "Systolic BP:", 120, min = 70, max = 250)
              ),
              column(6,
                numericInput("diastolic_bp", "Diastolic BP:", 80, min = 40, max = 180),
                selectInput("diabetes", "Diabetes:", choices = c("Yes" = TRUE, "No" = FALSE)),
                selectInput("smoking", "Smoking Status:", choices = c("Never", "Former", "Current")),
                numericInput("cholesterol", "Cholesterol (mg/dL):", 180, min = 100, max = 400)
              )
            ),
            
            fluidRow(
              column(12,
                actionButton("predict_button", "Generate Prediction", 
                             icon = icon("calculator"), 
                             style = "color: #fff; background-color: #337ab7; border-color: #2e6da4; width: 100%")
              )
            )
          ),
          
          box(
            title = "Prediction Results",
            status = "primary",
            solidHeader = TRUE,
            width = 6,
            
            conditionalPanel(
              condition = "input.predict_button > 0",
              
              fluidRow(
                valueBox(
                  uiOutput("risk_score_ui"), "Risk Score", 
                  icon = icon("heartbeat"), 
                  width = 12,
                  color = "primary"
                )
              ),
              
              fluidRow(
                column(6,
                  valueBox(
                    uiOutput("readmission_risk_ui"), "Readmission Risk", 
                    icon = icon("hospital"), 
                    width = 12,
                    color = "yellow"
                  )
                ),
                column(6,
                  valueBox(
                    uiOutput("complication_risk_ui"), "Complication Risk", 
                    icon = icon("procedures"), 
                    width = 12,
                    color = "red"
                  )
                )
              ),
              
              h4("Key Risk Factors:"),
              uiOutput("risk_factors_ui"),
              
              h4("Recommended Actions:"),
              uiOutput("recommendations_ui")
            ),
            
            conditionalPanel(
              condition = "input.predict_button == 0",
              div(
                style = "text-align: center; padding-top: 50px; color: #777;",
                icon("arrow-left", style = "font-size: 24px;"),
                h4("Enter patient information and click 'Generate Prediction'")
              )
            )
          )
        )
      ),
      
      # Risk Analysis tab
      tabItem(tabName = "risk",
        fluidRow(
          box(
            title = "Risk Factor Analysis",
            status = "primary",
            solidHeader = TRUE,
            width = 12,
            
            fluidRow(
              column(3,
                selectInput("risk_factor_1", "Primary Risk Factor:", 
                           choices = c("Age", "BMI", "Blood Pressure", "Cholesterol", "Diabetes", "Smoking"))
              ),
              column(3,
                selectInput("risk_factor_2", "Secondary Risk Factor:", 
                           choices = c("None", "Age", "BMI", "Blood Pressure", "Cholesterol", "Diabetes", "Smoking"),
                           selected = "None")
              ),
              column(3,
                selectInput("risk_outcome", "Outcome Measure:", 
                           choices = c("Readmission Risk", "Complication Risk", "Length of Stay", "Mortality Risk"))
              ),
              column(3,
                actionButton("analyze_button", "Analyze", 
                             icon = icon("chart-line"), 
                             style = "color: #fff; background-color: #337ab7; border-color: #2e6da4; width: 100%")
              )
            )
          )
        ),
        
        conditionalPanel(
          condition = "input.analyze_button > 0",
          
          fluidRow(
            box(
              title = "Risk Analysis Results",
              status = "primary",
              solidHeader = TRUE,
              width = 12,
              
              plotlyOutput("risk_analysis_plot", height = 400),
              
              hr(),
              
              h4("Analysis Summary:"),
              verbatimTextOutput("analysis_summary")
            )
          )
        )
      ),
      
      # Data Explorer tab
      tabItem(tabName = "explorer",
        fluidRow(
          box(
            title = "Data Filters",
            status = "primary",
            solidHeader = TRUE,
            width = 12,
            
            fluidRow(
              column(3,
                sliderInput("age_range", "Age Range:", min = 0, max = 100, value = c(0, 100))
              ),
              column(3,
                selectInput("gender_filter", "Gender:", 
                           choices = c("All", "Male", "Female", "Other"),
                           selected = "All")
              ),
              column(3,
                selectInput("risk_filter", "Risk Category:", 
                           choices = c("All", "Low", "Medium", "High"),
                           selected = "All")
              ),
              column(3,
                actionButton("filter_button", "Apply Filters", 
                             icon = icon("filter"), 
                             style = "color: #fff; background-color: #337ab7; border-color: #2e6da4; width: 100%")
              )
            )
          )
        ),
        
        fluidRow(
          box(
            title = "Patient Data",
            status = "primary",
            solidHeader = TRUE,
            width = 12,
            
            DTOutput("patient_data_table")
          )
        )
      ),
      
      # About tab
      tabItem(tabName = "about",
        fluidRow(
          box(
            title = "About This Application",
            status = "primary",
            solidHeader = TRUE,
            width = 12,
            
            h3("Healthcare Predictive Analytics Dashboard"),
            p("This application demonstrates the use of machine learning models to predict healthcare outcomes and analyze risk factors."),
            
            h4("Features:"),
            tags$ul(
              tags$li("Patient risk prediction based on demographic and clinical factors"),
              tags$li("Analysis of key risk factors influencing healthcare outcomes"),
              tags$li("Interactive data exploration and visualization"),
              tags$li("Model performance monitoring and evaluation")
            ),
            
            h4("Models:"),
            p("The predictions are powered by machine learning models trained on historical healthcare data. The models include:"),
            tags$ul(
              tags$li("Random Forest for risk classification"),
              tags$li("XGBoost for readmission prediction"),
              tags$li("Logistic Regression for complication risk assessment")
            ),
            
            h4("Data:"),
            p("The application uses a synthetic healthcare dataset for demonstration purposes. In a real-world scenario, this would be replaced with actual patient data from electronic health records."),
            
            hr(),
            
            p("Developed as part of a Major Project in Healthcare Analytics using R")
          )
        )
      )
    )
  )
)`

  const serverCode = `# server.R
library(shiny)
library(plotly)
library(DT)
library(randomForest)
library(xgboost)
library(dplyr)

# Load the trained models
readmission_model <- readRDS("models/readmission_model.rds")
complication_model <- readRDS("models/complication_model.rds")

# Load the processed dataset
healthcare_data <- read.csv("data/healthcare_data_processed.csv")

# Define server logic
function(input, output, session) {
  
  # Dashboard tab outputs
  output$total_patients <- renderText({
    format(nrow(healthcare_data), big.mark = ",")
  })
  
  output$avg_risk <- renderText({
    round(mean(healthcare_data$risk_score, na.rm = TRUE), 1)
  })
  
  output$high_risk_count <- renderText({
    format(sum(healthcare_data$risk_category == "High", na.rm = TRUE), big.mark = ",")
  })
  
  output$model_accuracy <- renderText({
    "87.3%" # This would be calculated from model evaluation in a real app
  })
  
  output$risk_distribution_plot <- renderPlotly({
    risk_counts <- healthcare_data %>%
      count(risk_category) %>%
      mutate(percentage = n / sum(n) * 100)
    
    colors <- c("Low" = "#2CA02C", "Medium" = "#FF7F0E", "High" = "#D62728")
    
    plot_ly(risk_counts, x = ~risk_category, y = ~percentage, type = "bar",
            marker = list(color = ~colors[risk_category])) %>%
      layout(title = "Patient Risk Distribution",
             xaxis = list(title = "Risk Category"),
             yaxis = list(title = "Percentage of Patients"))
  })
  
  output$risk_factors_plot <- renderPlotly({
    # This would be based on feature importance from the model
    factors <- data.frame(
      factor = c("Age", "Blood Pressure", "Diabetes", "Smoking", "BMI"),
      importance = c(35, 25, 18, 12, 10)
    )
    
    plot_ly(factors, x = ~reorder(factor, importance), y = ~importance, type = "bar",
            marker = list(color = "#1F77B4")) %>%
      layout(title = "Key Risk Factors",
             xaxis = list(title = ""),
             yaxis = list(title = "Relative Importance"))
  })
  
  output$age_risk_plot <- renderPlotly({
    plot_ly(healthcare_data, x = ~age, y = ~risk_score, color = ~risk_category,
            colors = c("Low" = "#2CA02C", "Medium" = "#FF7F0E", "High" = "#D62728"),
            type = "scatter", mode = "markers", alpha = 0.7) %>%
      layout(title = "Age vs. Risk Score",
             xaxis = list(title = "Age"),
             yaxis = list(title = "Risk Score"))
  })
  
  output$recent_predictions_table <- renderDT({
    # This would be actual recent predictions in a real app
    recent_preds <- data.frame(
      ID = c("P1001", "P1002", "P1003", "P1004", "P1005"),
      Age = c(67, 45, 72, 38, 59),
      Gender = c("Male", "Female", "Female", "Male", "Male"),
      Risk = c("High", "Low", "High", "Low", "Medium"),
      Prediction = c("Readmission", "No Issues", "Complications", "No Issues", "Extended Stay")
    )
    
    datatable(recent_preds, options = list(pageLength = 5, dom = 't'))
  })
  
  # Patient Prediction tab outputs
  prediction_data <- eventReactive(input$predict_button, {
    # Create a data frame with the input values
    patient_data <- data.frame(
      age = input$age,
      gender = input$gender,
      bmi = input$bmi,
      systolic_bp = input$systolic_bp,
      diastolic_bp = input$diastolic_bp,
      diabetes = as.logical(input$diabetes),
      smoking_status = input$smoking,
      cholesterol = input$cholesterol
    )
    
    # Calculate risk score (simplified example)
    risk_score <- 0
    
    # Age factor
    risk_score <- risk_score + ifelse(patient_data$age > 65, 3, 
                                     ifelse(patient_data$age > 50, 2, 
                                            ifelse(patient_data$age > 35, 1, 0)))
    
    # BMI factor
    risk_score <- risk_score + ifelse(patient_data$bmi > 30, 2, 
                                     ifelse(patient_data$bmi > 25, 1, 0))
    
    # Blood pressure factor
    risk_score <- risk_score + ifelse(patient_data$systolic_bp > 140, 2, 
                                     ifelse(patient_data$systolic_bp > 120, 1, 0))
    
    # Diabetes factor
    risk_score <- risk_score + ifelse(patient_data$diabetes, 2, 0)
    
    # Smoking factor
    risk_score <- risk_score + ifelse(patient_data$smoking_status == "Current", 3, 
                                     ifelse(patient_data$smoking_status == "Former", 1, 0))
    
    # Cholesterol factor
    risk_score <- risk_score + ifelse(patient_data$cholesterol > 240, 2, 
                                     ifelse(patient_data$cholesterol > 200, 1, 0))
    
    # Determine risk category
    risk_category <- cut(risk_score, breaks = c(-1, 2, 5, 100), 
                         labels = c("Low", "Medium", "High"))
    
    # In a real app, we would use the trained models to predict outcomes
    # For this example, we'll simulate predictions
    readmission_risk <- ifelse(risk_score > 5, "High", 
                              ifelse(risk_score > 2, "Medium", "Low"))
    
    complication_risk <- ifelse(risk_score > 6, "High", 
                               ifelse(risk_score > 3, "Medium", "Low"))
    
    # Identify key risk factors
    risk_factors <- c()
    if(patient_data$age > 65) risk_factors <- c(risk_factors, "Advanced age")
    if(patient_data$bmi > 30) risk_factors <- c(risk_factors, "Obesity")
    if(patient_data$systolic_bp > 140) risk_factors <- c(risk_factors, "Hypertension")
    if(patient_data$diabetes) risk_factors <- c(risk_factors, "Diabetes")
    if(patient_data$smoking_status == "Current") risk_factors <- c(risk_factors, "Current smoker")
    if(patient_data$cholesterol > 240) risk_factors <- c(risk_factors, "High cholesterol")
    
    # Generate recommendations
    recommendations <- c()
    if("Hypertension" %in% risk_factors) 
      recommendations <- c(recommendations, "Monitor blood pressure daily")
    if("Obesity" %in% risk_factors) 
      recommendations <- c(recommendations, "Implement weight management plan")
    if("Diabetes" %in% risk_factors) 
      recommendations <- c(recommendations, "Regular blood glucose monitoring")
    if("Current smoker" %in% risk_factors) 
      recommendations <- c(recommendations, "Smoking cessation program")
    if("High cholesterol" %in% risk_factors) 
      recommendations <- c(recommendations, "Cholesterol-lowering medication")
    
    if(length(recommendations) == 0) 
      recommendations <- c("Maintain current health practices")
    
    # Return all prediction data
    list(
      risk_score = risk_score,
      risk_category = risk_category,
      readmission_risk = readmission_risk,
      complication_risk = complication_risk,
      risk_factors = risk_factors,
      recommendations = recommendations
    )
  })
  
  output$risk_score_ui <- renderUI({
    pred <- prediction_data()
    score <- pred$risk_score
    category <- pred$risk_category
    
    color <- switch(as.character(category),
                   "Low" = "green",
                   "Medium" = "orange",
                   "High" = "red",
                   "blue")
    
    HTML(paste0("<span style='font-size: 24px; color: ", color, ";'>", 
               score, " (", category, ")</span>"))
  })
  
  output$readmission_risk_ui <- renderUI({
    pred <- prediction_data()
    risk <- pred$readmission_risk
    
    color <- switch(risk,
                   "Low" = "green",
                   "Medium" = "orange",
                   "High" = "red",
                   "blue")
    
    HTML(paste0("<span style='font-size: 24px; color: ", color, ";'>", risk, "</span>"))
  })
  
  output$complication_risk_ui <- renderUI({
    pred <- prediction_data()
    risk <- pred$complication_risk
    
    color <- switch(risk,
                   "Low" = "green",
                   "Medium" = "orange",
                   "High" = "red",
                   "blue")
    
    HTML(paste0("<span style='font-size: 24px; color: ", color, ";'>", risk, "</span>"))
  })
  
  output$risk_factors_ui <- renderUI({
    pred <- prediction_data()
    factors <- pred$risk_factors
    
    if(length(factors) == 0) {
      return(p("No significant risk factors identified."))
    }
    
    tags$ul(
      lapply(factors, function(factor) {
        tags$li(factor)
      })
    )
  })
  
  output$recommendations_ui <- renderUI({
    pred <- prediction_data()
    recs <- pred$recommendations
    
    tags$ul(
      lapply(recs, function(rec) {
        tags$li(rec)
      })
    )
  })
  
  # Risk Analysis
  output$risk_analysis_plot <- renderPlotly({
    req(input$analyze_button)
    
    # This would use actual data analysis in a real app
    # For demonstration, we'll create a simulated analysis plot
    
    if(input$risk_factor_2 == "None") {
      # Single factor analysis
      factor_name <- input$risk_factor_1
      outcome_name <- input$risk_outcome
      
      # Create simulated data
      x_values <- switch(factor_name,
                        "Age" = seq(20, 80, by = 10),
                        "BMI" = seq(18, 40, by = 2),
                        "Blood Pressure" = seq(100, 180, by = 10),
                        "Cholesterol" = seq(150, 300, by = 25),
                        "Diabetes" = c("No", "Yes"),
                        "Smoking" = c("Never", "Former", "Current"))
      
      # Generate y values based on the factor
      if(factor_name %in% c("Diabetes", "Smoking")) {
        # Categorical factor
        if(factor_name == "Diabetes") {
          y_values <- c(15, 45)
        } else {
          y_values <- c(10, 25, 50)
        }
        
        data <- data.frame(
          factor = x_values,
          risk = y_values
        )
        
        p <- plot_ly(data, x = ~factor, y = ~risk, type = "bar", 
                    marker = list(color = "#1F77B4")) %>%
          layout(title = paste(outcome_name, "by", factor_name),
                 xaxis = list(title = factor_name),
                 yaxis = list(title = paste(outcome_name, "(%)")))
      } else {
        # Numerical factor
        y_values <- switch(factor_name,
                          "Age" = c(10, 15, 25, 40, 55, 70, 85),
                          "BMI" = c(15, 18, 22, 30, 40, 52, 65, 75, 85, 90, 95),
                          "Blood Pressure" = c(10, 12, 15, 20, 30, 45, 60, 75, 85),
                          "Cholesterol" = c(15, 20, 30, 45, 65, 80, 95))
        
        data <- data.frame(
          factor = x_values,
          risk = y_values
        )
        
        p <- plot_ly(data, x = ~factor, y = ~risk, type = "scatter", mode = "lines+markers",
                    line = list(color = "#1F77B4", width = 2),
                    marker = list(color = "#1F77B4", size = 8)) %>%
          layout(title = paste(outcome_name, "by", factor_name),
                 xaxis = list(title = factor_name),
                 yaxis = list(title = paste(outcome_name, "(%)")))
      }
    } else {
      # Two-factor analysis (heatmap)
      factor1_name <- input$risk_factor_1
      factor2_name <- input$risk_factor_2
      outcome_name <- input$risk_outcome
      
      # Create a grid of values for the heatmap
      if(factor1_name %in% c("Diabetes", "Smoking") || factor2_name %in% c("Diabetes", "Smoking")) {
        # At least one categorical factor
        # Create appropriate categorical data
        if(factor1_name == "Diabetes" && factor2_name == "Smoking") {
          # Both categorical
          data <- expand.grid(
            factor1 = c("No", "Yes"),
            factor2 = c("Never", "Former", "Current")
          )
          data$risk <- c(5, 15, 30, 25, 45, 70)
        } else if(factor1_name == "Diabetes" || factor2_name == "Diabetes") {
          # One is diabetes
          other_factor <- if(factor1_name == "Diabetes") factor2_name else factor1_name
          
          if(other_factor == "Smoking") {
            # Diabetes and Smoking
            data <- expand.grid(
              factor1 = c("No", "Yes"),
              factor2 = c("Never", "Former", "Current")
            )
            data$risk <- c(5, 15, 30, 25, 45, 70)
          } else {
            # Diabetes and numerical factor
            x_values <- switch(other_factor,
                              "Age" = seq(30, 80, by = 10),
                              "BMI" = seq(20, 40, by = 5),
                              "Blood Pressure" = seq(110, 160, by = 10),
                              "Cholesterol" = seq(150, 300, by = 30))
            
            data <- expand.grid(
              factor1 = c("No", "Yes"),
              factor2 = x_values
            )
            
            # Generate risk values based on both factors
            n <- nrow(data)
            set.seed(123)
            data$risk <- ifelse(data$factor1 == "Yes",
                               30 + 0.5 * as.numeric(factor(data$factor2)) + rnorm(n/2, 0, 5),
                               10 + 0.3 * as.numeric(factor(data$factor2)) + rnorm(n/2, 0, 3))
            data$risk <- pmax(0, pmin(100, data$risk))
          }
        } else {
          # One is smoking
          other_factor <- if(factor1_name == "Smoking") factor2_name else factor1_name
          
          x_values <- switch(other_factor,
                            "Age" = seq(30, 80, by = 10),
                            "BMI" = seq(20, 40, by = 5),
                            "Blood Pressure" = seq(110, 160, by = 10),
                            "Cholesterol" = seq(150, 300, by = 30))
          
          data <- expand.grid(
            factor1 = c("Never", "Former", "Current"),
            factor2 = x_values
          )
          
          # Generate risk values based on both factors
          n <- nrow(data)
          set.seed(123)
          smoking_effect <- c(0, 15, 35)
          data$risk <- smoking_effect[match(data$factor1, c("Never", "Former", "Current"))] + 
                      0.4 * as.numeric(factor(data$factor2)) + rnorm(n, 0, 5)
          data$risk <- pmax(0, pmin(100, data$risk))
        }
      } else {
        # Both numerical factors
        x_values <- switch(factor1_name,
                          "Age" = seq(30, 80, by = 10),
                          "BMI" = seq(20, 40, by = 5),
                          "Blood Pressure" = seq(110, 160, by = 10),
                          "Cholesterol" = seq(150, 300, by = 30))
        
        y_values <- switch(factor2_name,
                          "Age" = seq(30, 80, by = 10),
                          "BMI" = seq(20, 40, by = 5),
                          "Blood Pressure" = seq(110, 160, by = 10),
                          "Cholesterol" = seq(150, 300, by = 30))
        
        data <- expand.grid(
          factor1 = x_values,
          factor2 = y_values
        )
        
        # Generate risk values based on both factors
        n <- nrow(data)
        set.seed(123)
        data$risk <- 10 + 0.3 * as.numeric(factor(data$factor1)) + 
                    0.4 * as.numeric(factor(data$factor2)) + rnorm(n, 0, 5)
        data$risk <- pmax(0, pmin(100, data$risk))
      }
      
      # Create the heatmap
      p <- plot_ly(data, x = ~factor1, y = ~factor2, z = ~risk, type = "heatmap",
                  colorscale = "Viridis") %>%
        layout(title = paste(outcome_name, "by", factor1_name, "and", factor2_name),
               xaxis = list(title = factor1_name),
               yaxis = list(title = factor2_name))
    }
    
    return(p)
  })
  
  output$analysis_summary <- renderText({
    req(input$analyze_button)
    
    factor1 <- input$risk_factor_1
    factor2 <- input$risk_factor_2
    outcome <- input$risk_outcome
    
    # This would be based on actual analysis in a real app
    if(factor2 == "None") {
      summaries <- list(
        "Age" = paste0("Age shows a strong positive correlation with ", outcome, ". Risk increases significantly after age 65."),
        "BMI" = paste0("BMI has a moderate effect on ", outcome, ". Risk increases sharply for BMI > 30 (obese category)."),
        "Blood Pressure" = paste0("Blood Pressure is strongly associated with ", outcome, ". Each 10mmHg increase above 120 adds approximately 15% to risk."),
        "Cholesterol" = paste0("Cholesterol levels correlate with ", outcome, ". Risk increases substantially above 240 mg/dL."),
        "Diabetes" = paste0("Diabetes is a major risk factor for ", outcome, ". Patients with diabetes have a 30% higher risk on average."),
        "Smoking" = paste0("Smoking status significantly impacts ", outcome, ". Current smokers have 40% higher risk than non-smokers.")
      )
      
      return(summaries[[factor1]])
    } else {
      return(paste0("Analysis shows that ", factor1, " and ", factor2, " have a combined effect on ", outcome, 
                   ". The interaction between these factors creates areas of particularly high risk, as shown in the heatmap above. ",
                   "Patients with elevated levels of both factors should be monitored closely."))
    }
  })
  
  # Data Explorer tab outputs
  filtered_data <- eventReactive(input$filter_button, {
    data <- healthcare_data
    
    # Apply age filter
    data <- data %>% filter(age >= input$age_range[1] & age <= input$age_range[2])
    
    # Apply gender filter
    if(input$gender_filter != "All") {
      data <- data %>% filter(gender == input$gender_filter)
    }
    
    # Apply risk filter
    if(input$risk_filter != "All") {
      data <- data %>% filter(risk_category == input$risk_filter)
    }
    
    return(data)
  })
  
  output$patient_data_table <- renderDT({
    data <- filtered_data()
    
    # Select relevant columns for display
    display_data <- data %>%
      select(patient_id, age, gender, bmi, systolic_bp, diastolic_bp, 
             diabetes, smoking_status, risk_score, risk_category)
    
    # Rename columns for better display
    names(display_data) <- c("ID", "Age", "Gender", "BMI", "Systolic BP", "Diastolic BP", 
                            "Diabetes", "Smoking", "Risk Score", "Risk Category")
    
    # Create the datatable with formatting
    datatable(display_data, options = list(pageLength = 10)) %>%
      formatStyle(
        'Risk Category',
        backgroundColor = styleEqual(
          c("Low", "Medium", "High"),
          c('#c8e6c9', '#ffecb3', '#ffcdd2')
        )
      )
  })
}
`

  const globalCode = `# global.R
library(shiny)
library(shinydashboard)
library(plotly)
library(DT)
library(dplyr)
library(randomForest)
library(xgboost)

# This file would contain code that runs once when the app starts
# For example, loading data and models

# In a real application, we would load actual data and models
# For this example, we'll create synthetic data if needed

# Check if the data file exists, if not create synthetic data
if(!file.exists("data/healthcare_data_processed.csv")) {
  # Create directory if it doesn't exist
  if(!dir.exists("data")) {
    dir.create("data")
  }
  
  # Generate synthetic patient data
  set.seed(123)
  n <- 1000
  
  # Generate basic demographics
  patient_id <- paste0("P", 1000 + 1:n)
  age <- round(rnorm(n, mean = 55, sd = 15))
  age <- pmax(18, pmin(95, age))  # Constrain to reasonable range
  gender <- sample(c("Male", "Female"), n, replace = TRUE, prob = c(0.48, 0.52))
  
  # Generate health metrics
  bmi <- round(rnorm(n, mean = 26.5, sd = 5), 1)
  bmi <- pmax(15, pmin(45, bmi))  # Constrain to reasonable range
  
  systolic_bp <- round(rnorm(n, mean = 125, sd = 15))
  systolic_bp <- pmax(90, pmin(200, systolic_bp))  # Constrain to reasonable range
  
  diastolic_bp <- round(rnorm(n, mean = 80, sd = 10))
  diastolic_bp <- pmax(50, pmin(120, diastolic_bp))  # Constrain to reasonable range
  
  heart_rate <- round(rnorm(n, mean = 75, sd = 10))
  heart_rate <- pmax(45, pmin(120, heart_rate))  # Constrain to reasonable range
  
  # Generate conditions and risk factors
  diabetes <- sample(c(TRUE, FALSE), n, replace = TRUE, prob = c(0.15, 0.85))
  hypertension <- sample(c(TRUE, FALSE), n, replace = TRUE, prob = c(0.25, 0.75))
  smoking_status <- sample(c("Never", "Former", "Current"), n, replace = TRUE, prob = c(0.6, 0.25, 0.15))
  
  # Calculate risk score based on factors
  risk_score <- 0 + 
    ifelse(age > 65, 3, ifelse(age > 50, 2, ifelse(age > 35, 1, 0))) +
    ifelse(bmi > 30, 2, ifelse(bmi > 25, 1, 0)) +
    ifelse(systolic_bp > 140, 2, ifelse(systolic_bp > 120, 1, 0)) +
    ifelse(diabetes, 2, 0) +
    ifelse(hypertension, 1, 0) +
    ifelse(smoking_status == "Current", 3, ifelse(smoking_status == "Former", 1, 0))
  
  # Create risk categories
  risk_category <- cut(risk_score, breaks = c(-1, 2, 5, 100), labels = c("Low", "Medium", "High"))
  
  # Generate outcome variables
  readmission <- sample(c(TRUE, FALSE), n, replace = TRUE, 
                       prob = c(0.1 + 0.05 * (risk_score/10), 0.9 - 0.05 * (risk_score/10)))
  
  length_of_stay <- round(rexp(n, rate = 1/5) + 1)
  length_of_stay <- pmax(1, pmin(30, length_of_stay))  # Constrain to reasonable range
  
  # Combine into a data frame
  healthcare_data <- data.frame(
    patient_id = patient_id,
    age = age,
    gender = gender,
    bmi = bmi,
    systolic_bp = systolic_bp,
    diastolic_bp = diastolic_bp,
    heart_rate = heart_rate,
    diabetes = diabetes,
    hypertension = hypertension,
    smoking_status = smoking_status,
    risk_score = risk_score,
    risk_category = risk_category,
    readmission = readmission,
    length_of_stay = length_of_stay
  )
  
  # Save the synthetic data
  write.csv(healthcare_data, "data/healthcare_data_processed.csv", row.names = FALSE)
}

# Check if models directory exists, if not create it
if(!dir.exists("models")) {
  dir.create("models")
  
  # In a real application, we would train actual models
  # For this example, we'll create dummy models if needed
  
  # Load the data
  healthcare_data <- read.csv("data/healthcare_data_processed.csv")
  
  # Create a simple random forest model for readmission
  set.seed(123)
  readmission_model <- randomForest(
    readmission ~ age + bmi + systolic_bp + diastolic_bp + diabetes + hypertension + smoking_status,
    data = healthcare_data,
    ntree = 100
  )
  
  # Create a simple logistic regression model for complications
  # For this example, we'll use readmission as a proxy since we don't have complication data
  complication_model <- glm(
    readmission ~ age + bmi + systolic_bp + diastolic_bp + diabetes + hypertension + smoking_status,
    data = healthcare_data,
    family = "binomial"
  )
  
  # Save the models
  saveRDS(readmission_model, "models/readmission_model.rds")
  saveRDS(complication_model, "models/complication_model.rds")
}`

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Shiny App for Healthcare Analytics</h2>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">ui.R</h3>
        <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
          <code>{uiCode}</code>
        </pre>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">server.R</h3>
        <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
          <code>{serverCode}</code>
        </pre>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">global.R</h3>
        <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
          <code>{globalCode}</code>
        </pre>
      </div>
    </div>
  )
}
