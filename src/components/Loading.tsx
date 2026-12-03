import '../styles/Loading.css';
import loadingImage from "../assets/loading_4992613.png";

function Loading() {
    
    return ( 
            <div className="loading-background">
                <section className="loading-base">
                    <img src={loadingImage} className="loading-circle"></img>
                    <div className="loading-text">Loading...</div>
                </section>
            </div>
        )
}

export default Loading;