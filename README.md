# 3D Interactive Task Manager

A modern, visually stunning task management web application built with Flask, featuring 3D animations, interactive backgrounds, and user authentication.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Task Management**: Create, read, update, and delete tasks
- **3D Interactive Background**: Spline 3D scene with mouse-controlled camera
- **Live Particle Animation**: Dynamic particle system responding to mouse movement
- **Modern UI**: Glassmorphism design with smooth 3D animations
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Technologies Used

### Backend
- **Python 3.13**
- **Flask** - Web framework
- **SQLAlchemy** - ORM for database
- **SQLite** - Database engine
- **Flask-Login** - User session management
- **Werkzeug** - Password hashing

### Frontend
- **HTML5** - Page structure
- **CSS3** - Styling with animations and 3D effects
- **JavaScript (ES6+)** - Interactivity and animations
- **Spline 3D** - 3D scene rendering
- **HTML5 Canvas** - Particle system

### Development Tools
- **pip** - Package management
- **Virtual Environment** - Isolated Python environment
- **VS Code** - Code editor

## 📦 Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Create virtual environment**:
   ```bash
   python -m venv .venv
   ```

3. **Activate virtual environment**:
   - Windows: `.venv\Scripts\activate`
   - macOS/Linux: `source .venv/bin/activate`

4. **Install dependencies**:
   ```bash
   pip install flask flask-sqlalchemy flask-login
   ```

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Open in browser**: Navigate to `http://127.0.0.1:5000`

## 🎨 Features in Detail

### Authentication System
- User registration with secure password hashing
- Login/logout functionality
- Session management with Flask-Login

### Task Management
- Private task lists per user
- CRUD operations (Create, Read, Update, Delete)
- Task status tracking (To Do, In Progress, Done)
- Color-coded status indicators

### Visual Effects
- **3D Background**: Interactive Spline scene
- **Particle System**: 100 animated particles with mouse interaction
- **Smooth Animations**: CSS keyframes and JavaScript animations
- **Hover Effects**: 3D transforms on buttons and cards
- **Ripple Effects**: Click animations on interactive elements

### Responsive Design
- Mobile-friendly interface
- Adaptive layouts for different screen sizes
- Touch-friendly interactions

## 🏗️ Project Structure

```
code assignment/
├── app.py                 # Main Flask application
├── new_tasks.db          # SQLite database
├── templates/            # HTML templates
│   ├── index.html
│   ├── edit.html
│   ├── login.html
│   └── register.html
├── static/               # Static assets
│   ├── styles.css
│   └── script.js
└── instance/             # Instance-specific files
```

## 🔧 Configuration

The application uses the following key configurations:
- **SECRET_KEY**: Change this in production for security
- **SQLALCHEMY_DATABASE_URI**: Database connection string
- **DEBUG**: Set to False in production

## 🚀 Deployment

For production deployment:
1. Set `DEBUG = False` in `app.py`
2. Use a production WSGI server (e.g., Gunicorn)
3. Configure a proper database (PostgreSQL recommended)
4. Set a secure `SECRET_KEY`
5. Use HTTPS in production

Built with ❤️ using modern web technologies