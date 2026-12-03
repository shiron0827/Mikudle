import '../styles/Loading.css';

function Loading() {
    
    return ( 
            <div className="loading-background">
                <section className="loading-base">
                    <img src="src/assets/loading_4992613.png" className="loading-circle"></img>
                    <div className="loading-text">Loading...</div>
                </section>
            </div>
        )
}

export default Loading;