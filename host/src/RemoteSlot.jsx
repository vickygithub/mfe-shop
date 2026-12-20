import { lazy, Suspense, useMemo, useState } from "react"
import RemoteErrorBoundary from "./RemoteErrorBoundary";

// One lazy component per remote, kept outside the component so it survives navigation.
// Without this, every visit to a page created a new lazy component that started as
// "not loaded yet", so the Suspense fallback flashed even when the code was already downloaded.
const cache = new Map();

const getRemote = (load) => {
    if (!cache.has(load)) {
        cache.set(load, lazy(load));
    }
    return cache.get(load);
};

const RemoteSlot = ({ load, loadingText, name }) => {
    const [attempt, setAttempt] = useState(0);
    const Remote = useMemo(() => getRemote(load), [load, attempt]);

    const handleRetry = () => {
        // A failed lazy component stays failed, so remove it from the cache.
        // The next render then builds a fresh one and really requests the remote again.
        cache.delete(load);
        setAttempt((a) => a + 1);
    };

    console.log("Remote slot rendered for " + name)
    return (
        <RemoteErrorBoundary key={attempt} onRetry={handleRetry} name={name}>
            <Suspense fallback={<p>{loadingText}</p>}>
                <Remote />
            </Suspense>
        </RemoteErrorBoundary>
    )
}

export default RemoteSlot;