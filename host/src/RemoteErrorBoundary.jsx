import { Component } from "react";

class RemoteErrorBoundary extends Component {
    state = { hasError : false };

    static getDerivedStateFromError() {
        console.log("getDerivedStateFromError")
        return {hasError : true};
    }
    componentDidCatch(error) {
        console.log("componentDidCatch for" + this.props.name);
    }
    
    render() {
        console.log("RemoteErrorBoundary slot rendered for " + this.props.name)
        if (this.state.hasError) {
            return (
                <div>
                    <p>Something went wrong!!</p>
                    <button onClick={this.props.onRetry}>Try Again!</button>
                </div>
            )
        }
        console.log("Rendering" + this.props.name);
        return this.props.children;
    }
}

export default RemoteErrorBoundary;