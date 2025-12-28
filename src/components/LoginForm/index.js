import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

class LoginForm extends Component {
  state = {
    userValue: '',
    passwordValue: '',
    errorMsg: '',
    isError: false,
    showPassword: false,
  }

  successPage = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  failurePage = errorMsg => {
    this.setState({isError: true, errorMsg})
  }

  onSubmitForm = async e => {
    e.preventDefault()
    const {userValue, passwordValue} = this.state

    const userDetails = {username: userValue, password: passwordValue}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      console.log(data)
      this.successPage(data.jwt_token)
    } else {
      this.failurePage(data.error_msg)
    }
  }

  onChangeValue = e => {
    this.setState({userValue: e.target.value})
  }

  renderUser = () => {
    const {userValue} = this.state

    return (
      <div className="inputCon">
        <label className="label" htmlFor="user">
          USERNAME
        </label>
        <input
          type="text"
          placeholder="Username"
          className="input"
          value={userValue}
          onChange={this.onChangeValue}
          id="user"
        />
      </div>
    )
  }

  onChangeInputValue = () => {
    this.setState(e => ({showPassword: !e.showPassword}))
  }

  onChangePasswordValue = e => {
    this.setState({passwordValue: e.target.value})
  }

  renderPassword = () => {
    const {passwordValue, showPassword} = this.state

    const inputValue = showPassword ? 'text' : 'password'

    return (
      <div className="inputCon">
        <label className="label" htmlFor="password">
          PASSWORD
        </label>
        <input
          type={inputValue}
          placeholder="Password"
          className="input"
          value={passwordValue}
          onChange={this.onChangePasswordValue}
          id="password"
        />
      </div>
    )
  }

  renderShowPassword = () => {
    const {showPassword} = this.state
    return (
      <div className="con111">
        <input
          className="mbn"
          id="show"
          type="checkbox"
          checked={showPassword}
          onChange={this.onChangeInputValue}
        />
        <label className="label" htmlFor="show">
          Show Password
        </label>
      </div>
    )
  }

  render() {
    const {isError, errorMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="con1">
        <div className="con11">
          <form className="form" onSubmit={this.onSubmitForm}>
            <img
              className="formImg"
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="website logo"
            />
            {this.renderUser()}
            {this.renderPassword()}
            {this.renderShowPassword()}
            <button
              type="submit"
              style={{color: '#ffffff'}}
              className="submitBut"
            >
              Login
            </button>
            {isError && <p className="err">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default LoginForm
