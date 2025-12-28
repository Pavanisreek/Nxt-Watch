import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {HiFire} from 'react-icons/hi'
import Cookies from 'js-cookie'
import ThemeContext from '../../context/ThemeContext'
import Header from '../Header'
import Navbar from '../Navbar'
import FailurePage from '../FailurePage'

import './index.css'

import TrendVideoCard from '../TrendVideoCard'

const apiConstants = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failure: 'Failure',
  initial: 'INITIAL',
}

class Trending extends Component {
  state = {apiStatus: apiConstants.initial, trendingVideos: []}

  componentDidMount() {
    this.getTrending()
  }

  getTrending = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const token = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/videos/trending`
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
        publishedAt: e.published_at,
        thumbnailUrl: e.thumbnail_url,
        title: e.title,
        viewCount: e.view_count,
        channelName: e.channel.name,
        channelProfileImageUrl: e.channel.profile_image_url,
      }))
      console.log(data)
      this.setState({
        apiStatus: apiConstants.success,
        trendingVideos: formatData,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderTrendingVideoPage = () => {
    const {trendingVideos} = this.state

    return (
      <ul className="trending123">
        {trendingVideos.map(eachVideo => (
          <TrendVideoCard key={eachVideo.id} videoDetails={eachVideo} />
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
    this.getTrending()
  }

  renderFailure = () => <FailurePage onRetry={this.onRetry} />

  renderTrending = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderTrendingVideoPage()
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
            const textColor = isDark ? '#f9f9f9' : '#231f20'
            const bgColorr = isDark ? '#181818' : '#ebebeb'
            const bgCol = isDark ? '#0f0f0f' : '#cbd5e1'

            return (
              <div
                className="trending"
                style={{backgroundColor: bgColor, color: textColor}}
                data-testid="trending"
              >
                <div className="c1">
                  <Navbar />
                </div>
                <div className="trending11">
                  <div
                    className="trending111"
                    style={{backgroundColor: bgColorr}}
                  >
                    <div className="trr" style={{backgroundColor: bgCol}}>
                      <HiFire size={35} color="#ff0000" />
                    </div>
                    <h1 className="trendHead" style={{color: textColor}}>
                      Trending
                    </h1>
                  </div>
                  {this.renderTrending()}
                </div>
              </div>
            )
          }}
        </ThemeContext.Consumer>
      </>
    )
  }
}

export default Trending
