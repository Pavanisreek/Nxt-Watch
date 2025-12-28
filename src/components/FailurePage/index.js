import './index.css'
import ThemeContext from '../../context/ThemeContext'

const FailurePage = props => {
  const {onRetry} = props

  const onClickRetry = () => {
    onRetry()
  }

  return (
    <ThemeContext.Consumer>
      {value => {
        const {isDark} = value

        const bgColor = isDark ? '#231f20' : '#f9f9f9'
        const textColor = isDark ? '#ffffff' : '#000000'

        const imgUrl = isDark
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

        return (
          <div
            className="failureCon"
            style={{
              backgroundColor: bgColor,
              color: textColor,
            }}
          >
            <img src={imgUrl} alt="failure view" className="failureImg" />
            <h1
              className="head12"
              style={{color: isDark ? '#f1f5f9' : '#1e293b'}}
            >
              Oops! Something Went Wrong
            </h1>
            <p
              className="paraa"
              style={{color: isDark ? '#e2e8f0' : '#475569'}}
            >
              We are having some trouble to complete your request. <br /> Please
              try again later.
            </p>
            <button className="butt" type="button" onClick={onClickRetry}>
              Retry
            </button>
          </div>
        )
      }}
    </ThemeContext.Consumer>
  )
}
export default FailurePage
