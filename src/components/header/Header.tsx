import "./Header.css";

export default function Header() {
    return (
        <header className="header">
            <div className="shell-container">
                <div className="row">
                    <div className="col col-12">
                        <div className="header__inner">
                            <nav className="header__nav">
                                <a href="/">Home</a>
                                <a href="/about">About</a>
                                <a href="/projects">Projects</a>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
