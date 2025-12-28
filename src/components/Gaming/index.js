import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {SiYoutubegaming} from 'react-icons/si'
import Cookies from 'js-cookie'
import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Navbar from '../Navbar'
import FailurePage from '../FailurePage'
import GameCard from '../GameCard'
import './index.css'

const apiConstants = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failure: 'Failure',
  initial: 'INITIAL',
}

class Gaming extends Component {
  state = {gamingVideos: [], apiStatus: apiConstants.initial}

  componentDidMount() {
    this.getGamePage()
  }

  getGamePage = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const token = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/gaming`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const formatData = data.videos.map(e => ({
        id: e.id,
        title: e.title,
        thumbnailUrl: e.thumbnail_url,
        viewCount: e.view_count,
      }))
      console.log(data)
      this.setState({
        apiStatus: apiConstants.success,
        gamingVideos: formatData,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderGameVideoPage = () => {
    const {gamingVideos} = this.state

    return (
      <ul className="trendVideo">
        {gamingVideos.map(e => (
          <GameCard key={e.id} videoDetails={e} />
        ))}
      </ul>
    )
  }

  renderInprogress = () => (
    <div className="load" data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </div>
  )

  onRetry = () => {
    this.getGamePage()
  }

  renderFailure = () => <FailurePage onRetry={this.onRetry} />

  renderGamePage = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderGameVideoPage()
      case apiConstants.inProgress:
        return this.renderInprogress()
      case apiConstants.failure:
        return this.renderFailure()

      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <ThemeContext.Consumer>
          {value => {
            const {isDark} = value
            const bgColor = isDark ? '#0f0f0f' : '#f9f9f9'
            const bgColorr = isDark ? '#181818' : '#ebebeb'
            const bgCol = isDark ? '#0f0f0f' : '#cbd5e1'
            const textColor = isDark ? '#f9f9f9' : '#231f20'

            return (
              <div
                className="trending"
                style={{backgroundColor: bgColor, color: textColor}}
                data-testid="trending"
              >
                <div className="c1">
                  <Navbar />
                </div>

                <div className="trending11" data-testid="trending">
                  <div
                    className="trending111"
                    style={{backgroundColor: bgColorr}}
                  >
                    <div className="trr" style={{backgroundColor: bgCol}}>
                      <SiYoutubegaming size={35} color="#ff0000" />
                    </div>
                    <h1 className="trendHead" style={{color: textColor}}>
                      Gaming
                    </h1>
                  </div>
                  {this.renderGamePage()}
                </div>
              </div>
            )
          }}
        </ThemeContext.Consumer>
      </>
    )
  }
}

export default Gaming
