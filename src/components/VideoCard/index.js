import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import Header from '../Header'
import VideoPlayer from '../VideoPlayer'
import FailurePage from '../FailurePage'

import './index.css'

const apiConstants = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failure: 'Failure',
  initial: 'INITIAL',
}

class VideoCard extends Component {
  state = {
    apiStatus: apiConstants.initial,
    videosData: [],
    isLiked: false,
    isDisLiked: false,
  }

  componentDidMount() {
    this.getVideoCardDetails()
  }

  getVideoCardDetails = async () => {
    this.setState({apiStatus: apiConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()

      const formatData = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
        name: data.video_details.channel.name,
        profileImageUrl: data.video_details.channel.profile_image_url,
        subscriberCount: data.video_details.channel.subscriber_count,
      }

      this.setState({apiStatus: apiConstants.success, videosData: formatData})
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  clickLiked = () => {
    this.setState(e => ({isLiked: !e.isLiked, isDisLiked: false}))
  }

  clickDislike = () => {
    this.setState(e => ({isDisLiked: !e.isDisLiked, isLiked: false}))
  }

  renderVideoCardPage = () => {
    const {isLiked, isDisLiked, videosData} = this.state
    return (
      <VideoPlayer
        videosData={videosData}
        clickLiked={this.clickLiked}
        clickDislike={this.clickDislike}
        clickSaved={this.clickSaved}
        isLiked={isLiked}
        isDisLiked={isDisLiked}
      />
    )
  }

  renderInprogress = () => (
    <div data-testid="loader" className="load">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  onRetry = () => {
    this.getVideoCardDetails()
  }

  renderFailure = () => <FailurePage onRetry={this.onRetry} />

  renderVideoCard = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderVideoCardPage()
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
      <ThemeContext.Consumer>
        {value => {
          const {isDark} = value
          const textColor = isDark ? '#f9f9f9' : '#0f0f0f'
          const bgColor = isDark ? '#0f0f0f' : '#f9f9f9'

          return (
            <>
              <Header />
              <div
                className="videoCard"
                data-testid="videoItemDetails"
                style={{backgroundColor: bgColor, color: textColor}}
              >
                <div className="c1">
                  <Navbar />
                </div>
                <div className="videoCard1">{this.renderVideoCard()}</div>
              </div>
            </>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoCard
