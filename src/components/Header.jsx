function Header({ name, themeColor }) {
  return (
    <header
      style={{
        backgroundColor: themeColor,
        color: "white",
        padding: "15px"
      }}
    >
      <h1>{name}'s Portfolio</h1>
    </header>
  );
}

export default Header;