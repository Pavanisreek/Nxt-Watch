import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Navbar from '../Navbar'
import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDark} = value
      const textColor = isDark ? '#ffffff' : '#000000'

      const notFindImageUrl = isDark
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

      return (
        <>
          <Header />

          <div
            className="con"
            style={{
              backgroundColor: isDark ? '#181818' : '#f9f9f9',
              color: textColor,
            }}
          >
            <Navbar />
            <div className="con1">
              <img src={notFindImageUrl} alt="not found" className="image" />
              <h1
                className="head"
                style={{color: isDark ? '#f1f5f9' : '#1e293b'}}
              >
                Page Not Found
              </h1>
              <p
                className="para"
                style={{color: isDark ? '#e2e8f0' : '#475569'}}
              >
                We are sorry, the page you requested could not be found.
              </p>
            </div>
          </div>
        </>
      )
    }}
  </ThemeContext.Consumer>
)
export default NotFound
