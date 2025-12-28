import {Link, withRouter} from 'react-router-dom'

import {BsMoon, BsBrightnessHigh} from 'react-icons/bs'
import {FiLogOut, FiMenu} from 'react-icons/fi'
import {AiFillHome} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {FaFire} from 'react-icons/fa'
import {MdPlaylistAdd} from 'react-icons/md'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'

import './index.css'

import ThemeContext from '../../context/ThemeContext'

const Header = props => (
  <ThemeContext.Consumer>
    {value => {
      const {isDark, toggleTheme, activeTab, changeTab} = value
      const {history} = props

      const color = isDark ? '#ffffff' : '#00306e'
      const bgColor = isDark ? '#231f20' : '#f1f5f9'

      const activeTabBg = isDark ? '#475569' : '#cbd5e1'

      const textColor = isDark ? '#f9f9f9' : '#231f20'

      const changeTheme = () => {
        toggleTheme()
      }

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

      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        history.replace('/login')
      }

      return (
        <nav className="nav" style={{backgroundColor: bgColor}}>
          <div className="con23">
            <Link to="/">
              <img
                src={
                  isDark
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                }
                alt="website logo"
                className="image11"
              />
            </Link>
          </div>

          <div className="con233">
            <div>
              <button
                className="con232 ab"
                type="button"
                onClick={changeTheme}
                data-testid="theme"
                style={{color: isDark ? 'white' : 'black'}}
              >
                {isDark ? <BsBrightnessHigh size={25} /> : <BsMoon size={25} />}
              </button>
            </div>
            <Popup
              trigger={
                <div className="con232 ab display1">
                  <FiMenu color={color} size={25} />
                </div>
              }
              position="bottom center"
              closeOnDocumentClick
            >
              <ul className="navbarSmall">
                <li
                  style={{
                    backgroundColor:
                      activeTab === 'home' ? activeTabBg : 'transparent',
                  }}
                  className="icon"
                  key="home"
                  onClick={onClickHome}
                >
                  <Link
                    to="/"
                    style={{textDecoration: 'none', color: textColor}}
                    className="icon"
                  >
                    <AiFillHome
                      color={activeTab === 'home' ? '#ff0b37' : '#909090'}
                      className="ab"
                      size={20}
                    />
                    <p color={textColor} className="iconPara1">
                      Home
                    </p>
                  </Link>
                </li>

                <li
                  style={{
                    backgroundColor:
                      activeTab === 'trending' ? activeTabBg : 'transparent',
                  }}
                  className="icon"
                  key="trending"
                  onClick={onClickTrending}
                >
                  <Link
                    className="icon"
                    to="/trending"
                    style={{textDecoration: 'none', color: textColor}}
                    onClick={() => changeTab('trending')}
                  >
                    <FaFire
                      color={activeTab === 'trending' ? '#ff0b37' : '#909090'}
                      className="ab"
                      size={20}
                    />
                    <p color={textColor} className="iconPara1">
                      Trending
                    </p>
                  </Link>
                </li>

                <li
                  style={{
                    backgroundColor:
                      activeTab === 'game' ? activeTabBg : 'transparent',
                  }}
                  className="icon"
                  key="game"
                  onClick={onClickGame}
                >
                  <Link
                    to="/gaming"
                    style={{textDecoration: 'none', color: textColor}}
                    className="icon"
                  >
                    <SiYoutubegaming
                      color={activeTab === 'game' ? '#ff0b37' : '#909090'}
                      className="ab"
                      size={20}
                    />
                    <p color={textColor} className="iconPara1">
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
                      color={activeTab === 'saved' ? '#ff0b37' : '#909090'}
                      className="ab"
                      size={20}
                    />
                    <p color={textColor} className="iconPara1">
                      Saved Videos
                    </p>
                  </Link>
                </li>
              </ul>
            </Popup>

            <div className="con232 display12">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
                className="profile"
              />
            </div>
            <div className="display12">
              <Popup
                trigger={
                  <button
                    type="button"
                    className={isDark ? 'button1' : 'button'}
                  >
                    Logout
                  </button>
                }
                modal
              >
                {close => (
                  <div
                    className="modal"
                    style={{backgroundColor: isDark ? '#121212' : '#ffffff'}}
                  >
                    <p className={isDark ? 'mPara' : 'mPara1'}>
                      Are you sure, you want to logout?
                    </p>
                    <button
                      className={isDark ? 'mBut' : 'mmBut'}
                      type="button"
                      onClick={close}
                    >
                      Cancel
                    </button>
                    <button
                      className="mBut1"
                      type="button"
                      onClick={onClickLogout}
                    >
                      Confirm
                    </button>
                  </div>
                )}
              </Popup>
            </div>
            <div className="display1">
              <Popup
                trigger={
                  <button
                    type="button"
                    className={isDark ? 'buttonn1' : 'buttonn'}
                  >
                    <FiLogOut color={color} size={25} />
                  </button>
                }
                modal
              >
                {close => (
                  <div
                    className="modal"
                    style={{backgroundColor: isDark ? '#121212' : '#ffffff'}}
                  >
                    <p className={isDark ? 'mPara' : 'mPara1'}>
                      Are you sure, you want to logout?
                    </p>
                    <button
                      className={isDark ? 'mBut' : 'mmBut'}
                      type="button"
                      onClick={close}
                    >
                      Cancel
                    </button>
                    <button
                      className="mBut1"
                      type="button"
                      onClick={onClickLogout}
                    >
                      Confirm
                    </button>
                  </div>
                )}
              </Popup>
            </div>
          </div>
        </nav>
      )
    }}
  </ThemeContext.Consumer>
)

export default withRouter(Header)
