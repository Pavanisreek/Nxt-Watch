// src/components/Home.js
import {Component} from 'react'
import {AiOutlineClose, AiOutlineSearch} from 'react-icons/ai'

import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import Navbar from '../Navbar'

import FailurePage from '../FailurePage'
import ThemeContext from '../../context/ThemeContext'
import './index.css'
import HomeVideos from '../HomeVideos'

const apiConstants = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failure: 'Failure',
  initial: 'INITIAL',
}

class Home extends Component {
  state = {
    searchInput: '',
    isBanner: false,
    apiStatus: apiConstants.initial,
    videosData: [],
  }

  componentDidMount() {
    this.getVideosData()
  }

  getVideosData = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiConstants.inProgress})

    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      const formatData = data.videos.map(e => ({
        id: e.id,
        publishedAt: e.published_at,
        thumbnailUrl: e.thumbnail_url,
        title: e.title,
        viewCount: e.view_count,
        channelName: e.channel.name,
        channelProfileImageUrl: e.channel.profile_image_url,
      }))
      this.setState({videosData: formatData, apiStatus: apiConstants.success})
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  onClickSearch = () => {
    this.getVideosData()
  }

  onRetry = () => {
    this.setState({searchInput: ''}, this.getVideosData)
  }

  onClickBanner = () => {
    this.setState({isBanner: true})
  }

  renderVideoPage = () => {
    const {videosData} = this.state
    if (videosData.length === 0) {
      return this.renderNoVideos()
    }
    return (
      <>
        <ul className="ulCon">
          {videosData.map(e => (
            <HomeVideos key={e.id} videoDetails={e} />
          ))}
        </ul>
      </>
    )
  }

  renderNoVideos = () => (
    <div className="failure">
      <img
        className="failureImg"
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
      />
      <h1 className="failureHead">No Search results found</h1>
      <p className="failurePara">
        Try different key words or remove search filter
      </p>
      <button className="failureBut" type="button" onClick={this.getVideosData}>
        Retry
      </button>
    </div>
  )

  renderInprogress = () => (
    <div className="load" data-testid="loader">
      <Loader type="ThreeDots" color="#3b82f6" height="50" width="50" />
    </div>
  )

  renderFailure = () => <FailurePage onRetry={this.onRetry} />

  renderPage = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderVideoPage()
      case apiConstants.inProgress:
        return this.renderInprogress()
      case apiConstants.failure:
        return this.renderFailure()

      default:
        return null
    }
  }

  renderBanner = () => (
    <div
      className="banner"
      data-testid="banner"
      style={{
        backgroundImage: `url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="banner1">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
          className="bannerImg"
        />
        <p className="bannerPara">
          Buy Nxt Watch Premium prepaid plans with <br /> UPI
        </p>
        <button type="button" className="bannerBut">
          GET IT NOW
        </button>
      </div>
      <div className="banner11">
        <button
          className="but123"
          data-testid="close"
          type="button"
          onClick={this.onClickBanner}
        >
          <AiOutlineClose size={25} />
        </button>
      </div>
    </div>
  )

  onChangeInput = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {searchInput, isBanner} = this.state
    return (
      <>
        <Header />
        <ThemeContext.Consumer>
          {value => {
            const {isDark} = value
            const bgColor = isDark ? '#181818' : '#f9f9f9'
            const textColor = isDark ? '#ffffff' : '#000000'

            return (
              <div
                data-testid="home"
                className="home"
                style={{
                  backgroundColor: bgColor,
                  color: textColor,
                }}
              >
                <div className="c1">
                  <Navbar />
                </div>
                <div className="cc">
                  {!isBanner ? this.renderBanner() : ''}
                  <div className="homee">
                    <input
                      style={{
                        backgroundColor: isDark ? '#121212' : '#ffffff',
                        color: isDark ? '#ffffff' : '#121212',
                      }}
                      className="search"
                      type="search"
                      placeholder="Search"
                      value={searchInput}
                      onChange={this.onChangeInput}
                      color={textColor}
                    />
                    <button
                      type="button"
                      className="c"
                      data-testid="searchButton"
                      onClick={this.onClickSearch}
                      style={{backgroundColor: isDark ? '#121212' : '#ffffff'}}
                    >
                      <AiOutlineSearch size={20} />
                    </button>
                  </div>
                  {this.renderPage()}
                </div>
              </div>
            )
          }}
        </ThemeContext.Consumer>
      </>
    )
  }
}

export default Home
