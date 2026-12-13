"use client";

import { useState } from "react";
import { youtubeCreatorSteps, playerRecruitmentSteps } from "@/data/workflow";

export default function WorkflowSection() {
  const [activeTab, setActiveTab] = useState<"both" | "creator" | "recruitment">("both");

  return (
    <section className="workflow-section" id="workflow">
      <div className="wrap">
        <div className="section-header-center">
          <h2 className="section-title">
            The Production <span>Workflows.</span>
          </h2>
        </div>

        {/* Workflow Switcher Tabs */}
        <div className="workflow-tab-bar">
          <button
            className={`workflow-tab-btn ${activeTab === "both" ? "active" : ""}`}
            onClick={() => setActiveTab("both")}
          >
            <span>⚡ Side-by-Side View</span>
          </button>
          <button
            className={`workflow-tab-btn ${activeTab === "creator" ? "active" : ""}`}
            onClick={() => setActiveTab("creator")}
          >
            <span>🎬 YouTube &amp; Creator Pipeline</span>
          </button>
          <button
            className={`workflow-tab-btn ${activeTab === "recruitment" ? "active" : ""}`}
            onClick={() => setActiveTab("recruitment")}
          >
            <span>🏆 Athlete Recruitment Pipeline</span>
          </button>
        </div>

        {/* Dual Column Layout */}
        <div className={`workflow-dual-grid ${activeTab !== "both" ? "single-view" : ""}`}>
          {/* Column 1: YouTube & Content Creator Workflow */}
          {(activeTab === "both" || activeTab === "creator") && (
            <div className="workflow-column">
              <div className="workflow-column-header">
                <h3>YouTube &amp; Viral Video Pipeline</h3>
              </div>

              <div className="workflow-list">
                {youtubeCreatorSteps.map((step) => (
                  <div key={step.number} className="workflow-step-compact">
                    <div className="step-badge-col">
                      <span className="step-number">{step.number}</span>
                    </div>
                    <div className="step-content-col">
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Column 2: Player Recruitment Workflow */}
          {(activeTab === "both" || activeTab === "recruitment") && (
            <div className="workflow-column recruitment-column">
              <div className="workflow-column-header">
                <h3>Athlete Recruitment Reel Pipeline</h3>
              </div>

              <div className="workflow-list">
                {playerRecruitmentSteps.map((step) => (
                  <div key={step.number} className="workflow-step-compact">
                    <div className="step-badge-col athlete-badge">
                      <span className="step-number">{step.number}</span>
                    </div>
                    <div className="step-content-col">
                      <h4>{step.title}</h4>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
