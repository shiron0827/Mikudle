import '../styles/Loading.css';
import loadingImage from "../assets/loading_4992613.png";

interface LoadingProps {
    isFadingOut: boolean;
}

function Loading({ isFadingOut }: LoadingProps) {
    return (
        <div className={`loading-background ${isFadingOut ? "fade-out" : ""}`}>
            <section className="loading-base">
                <img src={loadingImage} className="loading-circle" />
                <div className="loading-text">Loading...</div>
            </section>
        </div>
    );
}

export default Loading;