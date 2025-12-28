import {Component} from 'react'
import {Link} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {FaFire} from 'react-icons/fa'
import {MdPlaylistAdd} from 'react-icons/md'

import ThemeContext from '../../context/ThemeContext'
import './index.css'

class Navbar extends Component {
  renderNavbar = () => (
    <ThemeContext.Consumer>
      {value => {
        const {isDark, changeTab, activeTab} = value

        const activeTabBg = isDark ? '#475569' : '#cbd5e1'
        const bgColor = isDark ? '#231f20' : '#f1f5f9'

        const textColor = isDark ? '#f9f9f9' : '#231f20'

        const onClickHome = () => {
          changeTab('home')
        }

        const onClickTrending = () => {
          changeTab('trending')
        }

        const onClickGame = () => {
          changeTab('game')
        }

        const onClickSaved = () => {
          changeTab('saved')
        }

        return (
          <div className="navbar">
            <div className="nav12" style={{backgroundColor: {bgColor}}}>
              <ul className="nav11">
                <li
                  key="home"
                  className="icon"
                  onClick={onClickHome}
                  style={{
                    backgroundColor:
                      activeTab === 'home' ? activeTabBg : 'transparent',
                  }}
                >
                  <Link
                    className="icon"
                    to="/"
                    style={{textDecoration: 'none', color: textColor}}
                  >
                    <AiFillHome
                      className="a"
                      size={25}
                      color={activeTab === 'home' ? '#ff0b37' : '#909090'}
                    />
                    <p color={textColor} className="iconPara">
                      Home
                    </p>
                  </Link>
                </li>
                <li
                  key="trending"
                  onClick={onClickTrending}
                  className="icon"
                  style={{
                    backgroundColor:
                      activeTab === 'trending' ? activeTabBg : 'transparent',
                  }}
                >
                  <Link
                    className="icon"
                    to="/trending"
                    style={{textDecoration: 'none', color: textColor}}
                  >
                    <FaFire
                      className="a"
                      size={25}
                      color={activeTab === 'trending' ? '#ff0b37' : '#909090'}
                    />
                    <p color={textColor} className="iconPara">
                      Trending
                    </p>
                  </Link>
                </li>
                <li
                  key="game"
                  onClick={onClickGame}
                  className="icon"
                  style={{
                    backgroundColor:
                      activeTab === 'game' ? activeTabBg : 'transparent',
                  }}
                >
                  <Link
                    className="icon"
                    to="/gaming"
                    style={{textDecoration: 'none', color: textColor}}
                  >
                    <SiYoutubegaming
                      className="a"
                      size={25}
                      color={activeTab === 'game' ? '#ff0b37' : '#909090'}
                    />

                    <p style={{color: {textColor}}} className="iconPara">
                      Gaming
                    </p>
                  </Link>
                </li>
                <li
                  key="saved"
                  onClick={onClickSaved}
                  className="icon"
                  style={{
                    backgroundColor:
                      activeTab === 'saved' ? activeTabBg : 'transparent',
                  }}
                >
                  <Link
                    className="icon"
                    to="/saved-videos"
                    style={{textDecoration: 'none', color: textColor}}
                  >
                    <MdPlaylistAdd
                      className="a"
                      size={25}
                      color={activeTab === 'saved' ? '#ff0b37' : '#909090'}
                    />
                    <p color={textColor} className="iconPara">
                      Saved videos
                    </p>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="contact">
              <div className="header">
                <p className="contactHead" style={{color: textColor}}>
                  CONTACT US
                </p>
              </div>
              <div className="contact1">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                  className="logo11"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                  className="logo11"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                  className="logo11"
                />
              </div>
              <div className="contact11">
                <p className="contactPara" style={{color: textColor}}>
                  Enjoy! Now to see your channels and recommendations!
                </p>
              </div>
            </div>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )

  render() {
    return <>{this.renderNavbar()}</>
  }
}

export default Navbar
