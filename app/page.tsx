"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Activity, Heart, Stethoscope, UserRound, BarChart3, PieChartIcon, LineChartIcon } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")

  // Sample data for visualizations
  const patientOutcomeData = [
    { name: "Jan", actual: 65, predicted: 68 },
    { name: "Feb", actual: 59, predicted: 60 },
    { name: "Mar", actual: 80, predicted: 79 },
    { name: "Apr", actual: 81, predicted: 82 },
    { name: "May", actual: 56, predicted: 58 },
    { name: "Jun", actual: 55, predicted: 53 },
    { name: "Jul", actual: 40, predicted: 42 },
  ]

  const riskFactorsData = [
    { name: "Age", value: 35 },
    { name: "BMI", value: 25 },
    { name: "Blood Pressure", value: 18 },
    { name: "Smoking", value: 12 },
    { name: "Family History", value: 10 },
  ]

  const diagnosisData = [
    { name: "Diabetes", value: 30 },
    { name: "Hypertension", value: 25 },
    { name: "Heart Disease", value: 20 },
    { name: "Respiratory", value: 15 },
    { name: "Other", value: 10 },
  ]

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"]

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Healthcare Predictive Analytics Dashboard</h1>

      <Tabs defaultValue="dashboard" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="predict">Predict Outcomes</TabsTrigger>
          <TabsTrigger value="analyze">Analyze Factors</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                <UserRound className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,248</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prediction Accuracy</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">94.2%</div>
                <p className="text-xs text-muted-foreground">+2.1% from last model</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Risk Assessments</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">842</div>
                <p className="text-xs text-muted-foreground">+18% from last month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChartIcon className="h-5 w-5" />
                  <span>Outcome Prediction Accuracy</span>
                </CardTitle>
                <CardDescription>Actual vs Predicted Recovery Rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={patientOutcomeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="actual" stroke="#8884d8" activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="predicted" stroke="#82ca9d" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Key Risk Factors</span>
                </CardTitle>
                <CardDescription>Impact on Patient Outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={riskFactorsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5" />
                <span>Diagnosis Distribution</span>
              </CardTitle>
              <CardDescription>Patient Conditions by Category</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={diagnosisData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {diagnosisData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predict" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5" />
                <span>Patient Outcome Prediction</span>
              </CardTitle>
              <CardDescription>Enter patient data to predict healthcare outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="Enter patient age" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bmi">BMI</Label>
                    <Input id="bmi" type="number" step="0.1" placeholder="Enter BMI" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bloodPressure">Blood Pressure (Systolic)</Label>
                    <Input id="bloodPressure" type="number" placeholder="Enter systolic BP" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="glucose">Blood Glucose (mg/dL)</Label>
                    <Input id="glucose" type="number" placeholder="Enter blood glucose" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="smoking">Smoking Status</Label>
                    <Select>
                      <SelectTrigger id="smoking">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never Smoked</SelectItem>
                        <SelectItem value="former">Former Smoker</SelectItem>
                        <SelectItem value="current">Current Smoker</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="familyHistory">Family History</Label>
                    <Select>
                      <SelectTrigger id="familyHistory">
                        <SelectValue placeholder="Select history" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="diabetes">Diabetes</SelectItem>
                        <SelectItem value="heart">Heart Disease</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cholesterol">Cholesterol (mg/dL)</Label>
                    <Input id="cholesterol" type="number" placeholder="Enter cholesterol" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>Generate Prediction</Button>
            </CardFooter>
          </Card>

          <Card className="hidden">
            <CardHeader>
              <CardTitle>Prediction Results</CardTitle>
              <CardDescription>Based on the provided patient data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium">Risk of Diabetes:</h3>
                    <p className="text-2xl font-bold text-amber-500">Medium (42%)</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">Risk of Heart Disease:</h3>
                    <p className="text-2xl font-bold text-red-500">High (78%)</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">Readmission Risk:</h3>
                    <p className="text-2xl font-bold text-green-500">Low (12%)</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">Recovery Timeline:</h3>
                    <p className="text-2xl font-bold">4-6 weeks</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="text-sm font-medium mb-2">Recommended Actions:</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Schedule follow-up appointment in 2 weeks</li>
                    <li>Monitor blood pressure daily</li>
                    <li>Reduce sodium intake</li>
                    <li>Begin moderate exercise program</li>
                    <li>Consider statin medication</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analyze" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Risk Factor Analysis</CardTitle>
              <CardDescription>Adjust factors to see impact on outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="age-slider">Age</Label>
                    <span className="text-sm">45 years</span>
                  </div>
                  <Slider id="age-slider" defaultValue={[45]} max={100} step={1} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="bmi-slider">BMI</Label>
                    <span className="text-sm">27.5</span>
                  </div>
                  <Slider id="bmi-slider" defaultValue={[27.5]} max={50} step={0.5} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="bp-slider">Blood Pressure (Systolic)</Label>
                    <span className="text-sm">130 mmHg</span>
                  </div>
                  <Slider id="bp-slider" defaultValue={[130]} max={200} step={1} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="glucose-slider">Blood Glucose</Label>
                    <span className="text-sm">110 mg/dL</span>
                  </div>
                  <Slider id="glucose-slider" defaultValue={[110]} max={300} step={1} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="cholesterol-slider">Cholesterol</Label>
                    <span className="text-sm">190 mg/dL</span>
                  </div>
                  <Slider id="cholesterol-slider" defaultValue={[190]} max={300} step={1} />
                </div>

                <div className="pt-4">
                  <Button className="w-full">Analyze Impact</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hidden">
            <CardHeader>
              <CardTitle>Impact Analysis Results</CardTitle>
              <CardDescription>How changes in risk factors affect outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { name: "Current", diabetes: 42, heart: 78, readmission: 12 },
                    { name: "Optimized", diabetes: 28, heart: 45, readmission: 8 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="diabetes" name="Diabetes Risk %" fill="#FFBB28" />
                  <Bar dataKey="heart" name="Heart Disease Risk %" fill="#FF8042" />
                  <Bar dataKey="readmission" name="Readmission Risk %" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 pt-4 border-t">
                <h3 className="text-sm font-medium mb-2">Key Findings:</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Reducing BMI to 24 would lower heart disease risk by 33%</li>
                  <li>Lowering blood pressure to 120 would reduce stroke risk by 25%</li>
                  <li>Controlling glucose levels could decrease diabetes risk by 14%</li>
                  <li>Combined lifestyle changes could extend life expectancy by 6-8 years</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
