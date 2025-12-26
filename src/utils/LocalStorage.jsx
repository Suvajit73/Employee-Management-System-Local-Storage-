const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "rahul.kumar@company.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Implement Login API",
        taskDescription: "Develop REST API for user authentication",
        taskDate: "2025-01-05",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix Auth Bug",
        taskDescription: "Resolve token expiration issue",
        taskDate: "2025-01-03",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review PRs from frontend team",
        taskDate: "2025-01-02",
        category: "Review",
        active: false,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "priya.sharma@company.com",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 0,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Build Dashboard UI",
        taskDescription: "Create responsive admin dashboard",
        taskDate: "2025-01-06",
        category: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "UI Bug Fix",
        taskDescription: "Fix alignment issues on mobile view",
        taskDate: "2025-01-04",
        category: "Bug Fix",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Optimize Components",
        taskDescription: "Improve component reusability",
        taskDate: "2025-01-01",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Arjun",
    email: "arjun.singh@company.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "Payment Gateway Integration",
        taskDescription: "Integrate Stripe payment service",
        taskDate: "2025-01-08",
        category: "Integration",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Write Unit Tests",
        taskDescription: "Add Jest tests for services",
        taskDate: "2025-01-05",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Deploy to Staging",
        taskDescription: "Deploy latest build to staging server",
        taskDate: "2025-01-03",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "neha.verma@company.com",
    password: "123",
    taskCounts: {
      active: 0,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskTitle: "API Documentation",
        taskDescription: "Document APIs using Swagger",
        taskDate: "2025-01-06",
        category: "Documentation",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Sprint Planning",
        taskDescription: "Prepare sprint backlog with team",
        taskDate: "2025-01-04",
        category: "Agile",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Client Demo",
        taskDescription: "Present features to client",
        taskDate: "2025-01-02",
        category: "Meeting",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Rohit",
    email: "rohit.mehta@company.com",
    password: "123",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        taskTitle: "Server Monitoring",
        taskDescription: "Monitor AWS EC2 performance",
        taskDate: "2025-01-03",
        category: "DevOps",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Database Optimization",
        taskDescription: "Optimize MongoDB queries",
        taskDate: "2025-01-07",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Security Patch",
        taskDescription: "Apply latest security updates",
        taskDate: "2025-01-01",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    firstName: "Suvajit",
    email: "admin.hr@company.com",
    password: "123"
  }
];



export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees))
  localStorage.setItem("admin", JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"))  
  const admin = JSON.parse(localStorage.getItem("admin"))  
  
  return{employees,admin}
  
}
