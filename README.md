# 📝 ProBlog

ProBlog is a full-stack blogging platform built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **Appwrite**. It allows users to create an account, write and manage blog posts, upload featured images, and explore articles shared by the community through a clean and responsive interface.

---

## 🚀 Features

* 🔐 User Authentication (Sign Up, Login & Logout)
* ✍️ Create New Blog Posts
* 📝 Edit Existing Posts
* 🗑️ Delete Posts
* 🖼️ Upload Featured Images
* 📖 Rich Text Editor (TinyMCE)
* 📱 Fully Responsive Design
* 🔒 Protected Routes
* 📚 Browse All Published Posts
* 👤 Authors Can Manage Their Own Posts

---

## 🛠️ Tech Stack

### Frontend

* React
* React Router DOM
* Redux Toolkit
* React Hook Form
* Tailwind CSS
* TinyMCE Editor
* Lucide React

### Backend

* Appwrite Authentication
* Appwrite Database
* Appwrite Storage

---

## 📁 Project Structure

```text
public/                # Images and static assets
src/
│
├── appwrite/          # Appwrite services
├── components/        # Reusable UI components
├── pages/             # Application pages
├── store/             # Redux store and slices
├── conf/              # Configuration files            
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/Atul-Hirpara/problog.git
```

### Navigate into the project

```bash
cd problog
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
VITE_APPWRITE_URL=YOUR_APPWRITE_URL
VITE_APPWRITE_PROJECT_ID=YOUR_PROJECT_ID
VITE_APPWRITE_DATABASE_ID=YOUR_DATABASE_ID
VITE_APPWRITE_COLLECTION_ID=YOUR_COLLECTION_ID
VITE_APPWRITE_BUCKET_ID=YOUR_BUCKET_ID
```

### Start the development server

```bash
npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

## 👨‍💻 Author

**Atul Hirpara**

Feel free to connect and explore the project.

---

## 🌐 Live Demo

🔗 [View ProBlog Live](https://problog-eight.vercel.app/)

---

## 📄 License

This project is developed for educational and portfolio purposes.
