import './Header.css'

function Header({ status }) {
  return (
    <header className="header">
      <p className="header__badge">CLICK BATTLE</p>
      <h1 className="header__title">
        고양이 <span>VS</span> 강아지
      </h1>
      <p className="header__subtitle">{status}</p>
    </header>
  )
}

export default Header
