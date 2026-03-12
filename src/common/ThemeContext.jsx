import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

// Tính theme dựa trên giờ hiện tại ở Việt Nam (Asia/Ho_Chi_Minh)
const getVietnamTheme = () => {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      hour12: false,
      timeZone: 'Asia/Ho_Chi_Minh',
    });

    const parts = formatter.formatToParts(new Date());
    const hourPart = parts.find((p) => p.type === 'hour');
    const hour = hourPart ? parseInt(hourPart.value, 10) : 12;

    // Dark mode từ 18h tối tới trước 6h sáng theo giờ Việt Nam
    return hour >= 18 || hour < 6 ? 'dark' : 'light';
  } catch (e) {
    // fallback nếu có lỗi thì dùng light
    return 'light';
  }
};

export const ThemeProvider = ({ children }) => {
  // Theme mặc định phụ thuộc vào giờ Việt Nam, không dùng localStorage nữa
  const [theme, setTheme] = useState(getVietnamTheme);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
