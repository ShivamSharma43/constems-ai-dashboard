# 🚀 CSV Dashboard – Constems AI

A modern, responsive React-based web application that allows users to upload CSV files, visualize structured data, and perform dynamic filtering, sorting, and exporting.

This project is designed to align with the **UI/UX of Constems AI**, delivering a clean and professional data dashboard experience.

---

## 📌 Features

### 📁 CSV Upload & Parsing

* Upload `.csv` files via file picker
* Parses CSV into structured JSON using **PapaParse**
* Handles empty rows and invalid formats gracefully

### 📊 Data Visualization

* Dynamic table rendering based on CSV headers
* Sticky table headers
* Horizontal scrolling for large datasets
* Clean and minimal UI

### 🔍 Advanced Filtering

* Column-based filtering:

  * Text filters for string fields
  * Dropdown filters for categorical data
  * Range filters for numeric values
* Global search across all columns
* Supports multiple filters simultaneously

### ↕️ Sorting & Pagination

* Sort columns (ascending/descending)
* Pagination support (15 / 25 / 50 rows)
* Smooth navigation between pages

### 📤 Export Functionality

* Export filtered data as a CSV file

---

## 🎨 UI & Design

* Inspired by **Constems AI website**
* Clean white + blue theme
* Fully responsive design (mobile-friendly)
* Minimal and professional layout
* Custom Navbar, Footer, and Loading Screen

---

## 🧭 Navigation

* `/csv-dashboard` → Main Dashboard Page
* `/` → Redirects to `/csv-dashboard`
* Navbar includes:

  * Home → redirects to Constems AI website
  * CSV Dashboard → active page

---

## 🧩 Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **CSV Parsing:** PapaParse
* **Routing:** React Router DOM

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```
git clone <your-repo-link>
cd <project-folder>
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Run Development Server

```
npm run dev
```

### 4️⃣ Build for Production

```
npm run build
```

---


## 🎯 Key Highlights

* Designed to feel like an **internal tool for Constems AI**
* Focus on **clean UX + performance**
* Handles real-world CSV datasets efficiently
* Modular and scalable component structure

---

## 💡 Future Improvements

* Column visibility toggle
* Dark mode support
* AI-powered insights from CSV data
* Data visualization (charts & graphs)

---

## 👨‍💻 Author

**Shivam Sharma**

---

## 📄 License

This project is created as part of a recruitment assignment and is intended for evaluation purposes.
