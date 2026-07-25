import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Home from "./pages/home/Home";
import JobDetails from "./pages/jobdetails/JobDetails";
import SavedJobs from "./pages/savedjobs/SavedJobs";

function AnimatedRoutes() {

    const location = useLocation();

    return (

        <AnimatePresence mode="wait">

            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                    duration: 0.22,
                    ease: "easeInOut"
                }}
            >

                <Routes location={location}>

                    <Route path="/" element={<Home />} />

                    <Route path="/jobs/:jobId" element={<JobDetails />} />

                    <Route path="/saved" element={<SavedJobs />} />

                </Routes>

            </motion.div>

        </AnimatePresence>

    );

}

export default function App() {

    return (

        <BrowserRouter>

            <AnimatedRoutes />

        </BrowserRouter>

    );

}