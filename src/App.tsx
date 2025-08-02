import React, { useState, useEffect } from 'react';
import FAQList from './components/FAQList';
import './App.scss';

const faqs = [
  {
    question: 'Q1. Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet consectetur. Sit mauris ante sed ullamcorper adipiscing. Cras tortor nunc sed risus sit dictum gravida nunc facilisis. Vulputate sit risus ornare integer ut faucibus posuere. Fringilla eros pulvinar lectus arcu adipiscing nunc. At posuere faucibus urna mattis ipsum velit augue penatibus elementum. Interdum sagittis mi lorem vitae dolor. In diam pulvinar leo elit massa varius aliquam eget. Ut proin urna in sit sodales. Fermentum viverra nisl pellentesque tortor fermentum proin justo purus mollis. Lorem ultrices integer nulla nulla enim amet scelerisque porta eu. Orci dictumst integer auctor turpis venenatis.'
  },
  {
    question: 'Q2. Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet consectetur. Vali habitant eget eu cursus. Porttitor lacus ut sit eu orci enim rutrum dictum rhoncus facilisis eu augue. Fusce sagittis suspendisse tincidunt enim cursus proin egestas rutrum accumsan. Nunc erat amet habitant enim ac.'
  },
  {
    question: 'Q3. Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet consectetur. Vali habitant eget eu cursus. Porttitor lacus ut sit eu orci enim rutrum dictum rhoncus facilisis eu augue. Fusce sagittis suspendisse tincidunt enim cursus proin egestas rutrum accumsan. Nunc erat amet habitant enim ac. End rhoncus rhoncus facilisis orci pretium augue eu.'
  },
  {
    question: 'Q4. Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet consectetur. Enim justo sagittis facilisis eu rutrum rhoncus. Eu dictum lacus eu massa eget ut nec amet sodales integer nulla enim erat facilisis scelerisque porta eu. Cras dictumst integer auctor turpis venenatis.'
  },
  {
    question: 'Q5. Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet consectetur. Enim justo sagittis facilisis eu rutrum rhoncus. Eu dictum lacus eu massa eget ut nec amet sodales integer nulla enim erat facilisis scelerisque porta eu. Cras dictumst integer auctor turpis venenatis.'
  }
];

const useLayout = () => {
  const [layout, setLayout] = useState<'desktop' | 'mobile'>('desktop');
  useEffect(() => {
    const checkLayout = () => {
      setLayout(window.innerWidth > 768 ? 'desktop' : 'mobile');
    };
    checkLayout();
    window.addEventListener('resize', checkLayout);
    return () => window.removeEventListener('resize', checkLayout);
  }, []);
  return layout;
};

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const layout = useLayout();

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className={`app${darkMode ? ' dark' : ''}`}>
      <header className="app-header">
        <h1>Frequently asked questions</h1>
        <button
          className="dark-mode-toggle"
          onClick={() => setDarkMode((d) => !d)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '🌙' : '☀️'}
        </button>
      </header>
      <main className={`main-layout ${layout}`}>
        <FAQList faqs={faqs} layout={layout} />
      </main>
    </div>
  );
};

export default App;