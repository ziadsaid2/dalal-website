// مثال لكيفية إضافة زر Components في مشروع React
// هذا المثال يوضح كيفية تعديل الكود الذي شاركته

import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';

// مكون صفحة المكونات
const ComponentsPage = () => {
  return (
    <div className="components-page">
      <div className="components-container">
        <h1>مكتبة المكونات والأدوات</h1>
        <p>مجموعة من المكونات والأدوات المفيدة التي يمكن إعادة استخدامها في مشاريع مختلفة</p>
        
        <div className="components-grid">
          <div className="component-card">
            <h3>مكون الأزرار التفاعلية</h3>
            <p>مجموعة من الأزرار بتصاميم مختلفة وتأثيرات تفاعلية جميلة</p>
            <div className="component-demo">
              <button className="demo-button">زر أساسي</button>
              <button className="demo-button secondary">زر ثانوي</button>
              <button className="demo-button info">زر معلومات</button>
            </div>
          </div>
          
          <div className="component-card">
            <h3>مكونات النماذج</h3>
            <p>حقول إدخال وعناصر نماذج بتصميم حديث ومتجاوب</p>
            <div className="component-demo">
              <input type="text" className="demo-input" placeholder="اسم المستخدم" />
              <input type="email" className="demo-input" placeholder="البريد الإلكتروني" />
              <input type="password" className="demo-input" placeholder="كلمة المرور" />
            </div>
          </div>
          
          <div className="component-card">
            <h3>مكون البطاقات</h3>
            <p>بطاقات لعرض المحتوى بطريقة منظمة وجذابة</p>
            <div className="component-demo">
              <div className="demo-card">
                <h4>عنوان البطاقة</h4>
                <p>محتوى البطاقة يمكن أن يحتوي على نص أو صور أو أي عناصر أخرى</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// مكون التنقل المحدث
const NavigationBar = ({ currentSection, scrollToSection, showBackToTop, scrollToTop }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // التحقق من الصفحة الحالية
  const isComponentsPage = location.pathname === '/components';
  const isHomePage = location.pathname === '/' || location.pathname === '/home';
  
  const handleNavigation = (section) => {
    if (section === 'components') {
      navigate('/components');
    } else if (section === 'home') {
      navigate('/');
    } else if (isHomePage) {
      // إذا كنا في الصفحة الرئيسية، استخدم التمرير العادي
      scrollToSection(section);
    } else {
      // إذا كنا في صفحة أخرى، انتقل للرئيسية أولاً ثم مرر
      navigate('/');
      setTimeout(() => scrollToSection(section), 100);
    }
  };

  return (
    <div className="topbar">
      <div className="brand">Portfolio</div>
      <nav className="nav">
        {/* زر العودة للرئيسية (يظهر فقط في صفحة المكونات) */}
        {isComponentsPage && (
          <button
            className="nav-btn"
            onClick={() => navigate('/')}
          >
            الرئيسية
          </button>
        )}
        
        {/* أزرار التنقل العادية (تظهر فقط في الصفحة الرئيسية) */}
        {isHomePage && (
          <>
            <button
              className={`nav-btn ${currentSection === 'projects' ? 'active' : ''}`}
              onClick={() => handleNavigation('projects')}
            >
              Projects
            </button>
            <button
              className={`nav-btn ${currentSection === 'skills' ? 'active' : ''}`}
              onClick={() => handleNavigation('skills')}
            >
              Skills
            </button>
            <button
              className={`nav-btn ${currentSection === 'education' ? 'active' : ''}`}
              onClick={() => handleNavigation('education')}
            >
              Education
            </button>
            <button
              className={`nav-btn ${currentSection === 'experience' ? 'active' : ''}`}
              onClick={() => handleNavigation('experience')}
            >
              Experience
            </button>
            <button
              className={`nav-btn ${currentSection === 'contact' ? 'active' : ''}`}
              onClick={() => handleNavigation('contact')}
            >
              Contact
            </button>
          </>
        )}
        
        {/* زر المكونات (يظهر في جميع الصفحات) */}
        <button
          className={`nav-btn components-btn ${isComponentsPage ? 'active' : ''}`}
          onClick={() => handleNavigation('components')}
        >
          المكونات
        </button>
        
        {/* زر العودة للأعلى (يظهر فقط في الصفحة الرئيسية) */}
        {isHomePage && showBackToTop && (
          <button className={`nav-btn back-btn show`} onClick={scrollToTop}>
            ← Back to Top
          </button>
        )}
      </nav>
    </div>
  );
};

// المكون الرئيسي المحدث
const App = () => {
  const [currentSection, setCurrentSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const homeRef = useRef(null);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setCurrentSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentSection('home');
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="app-shell" ref={homeRef}>
        <NavigationBar 
          currentSection={currentSection}
          scrollToSection={scrollToSection}
          showBackToTop={showBackToTop}
          scrollToTop={scrollToTop}
        />

        <Routes>
          <Route path="/" element={
            <div className="container">
              <Home />
            </div>
          } />
          <Route path="/components" element={<ComponentsPage />} />
        </Routes>
        
        <ToastContainer />
      </div>
    </Router>
  );
};

export default App;

/* 
إضافات CSS مطلوبة لتنسيق الزر الجديد:

.components-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  color: white !important;
  border: none;
  font-weight: bold;
}

.components-btn:hover {
  background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%) !important;
  transform: translateY(-2px);
}

.components-btn.active {
  background: linear-gradient(135deg, #4c51bf 0%, #553c9a 100%) !important;
}

.components-page {
  min-height: 100vh;
  padding: 2rem;
  background: #f8f9fa;
}

.components-container {
  max-width: 1200px;
  margin: 0 auto;
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.component-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.component-card:hover {
  transform: translateY(-5px);
}

.component-demo {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1rem;
}

.demo-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  margin: 0.5rem;
  transition: all 0.3s ease;
}

.demo-button:hover {
  transform: translateY(-2px);
}

.demo-button.secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.demo-button.info {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.demo-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  margin: 0.5rem 0;
  font-size: 1rem;
}

.demo-input:focus {
  outline: none;
  border-color: #667eea;
}

.demo-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
*/