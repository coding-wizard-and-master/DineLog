import React from "react";
import { useNavigate } from "react-router-dom";
import UpdateRestaurant from "../components/UpdateRestaurant";

const UpdatePage = () => {
    const navigate = useNavigate();
    return (
        <div className="update-container">
            <div className="page-hero">
                <button className="back-link" onClick={() => navigate("/")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
                    ← Back to restaurants
                </button>
                <h1 className="page-hero-title">Update Restaurant</h1>
                <p className="page-hero-subtitle">Edit the details below and save your changes</p>
            </div>
            <div className="update-form-card">
                <UpdateRestaurant />
            </div>
        </div>
    );
};

export default UpdatePage;