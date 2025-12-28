import {Redirect, Route, Switch} from 'react-router-dom'
import {Component} from 'react'
import Home from './components/Home'
import NotFound from './components/NotFound'
import LoginForm from './components/LoginForm'
import ProtectedRoute from './components/ProtectedRoute'
import VideoCard from './components/VideoCard'
import Trending from './components/Trending'
import SavedPlaylist from './components/SavedPlaylist'
import Gaming from './components/Gaming'
import ThemeContext from './context/ThemeContext'

import './App.css'

// Replace your code here
class App extends Component {
  state = {isDark: false, activeTab: 'home', savedVideos: []}

  toggleTheme = () => {
    this.setState(e => ({isDark: !e.isDark}))
  }

  changeTab = tabId => {
    this.setState({activeTab: tabId})
  }

  addVideo = video => {
    const {savedVideos} = this.state
    const findVideo = savedVideos.findIndex(e => e.id === video.id)

    if (findVideo === -1) {
      this.setState({savedVideos: [...savedVideos, video]})
    } else {
      this.setState({savedVideos: savedVideos.filter(e => e.id !== video.id)})
    }
  }

  render() {
    const {isDark, savedVideos, activeTab} = this.state

    return (
      <ThemeContext.Provider
        value={{
          isDark,
          activeTab,
          savedVideos,
          toggleTheme: this.toggleTheme,
          addVideo: this.addVideo,
          changeTab: this.changeTab,
        }}
      >
        <Switch>
          <ProtectedRoute exact path="/" component={Home} />
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/videos/:id" component={VideoCard} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute
            exact
            path="/saved-videos"
            component={SavedPlaylist}
          />
          <Route exact path="/bad-path" component={NotFound} />
          <Redirect to="/bad-path" />
        </Switch>
      </ThemeContext.Provider>
    )
  }
}

export default App
