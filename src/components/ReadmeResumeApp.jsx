import React, { useEffect, useState } from 'react';
import { isMobileViewport } from '../desktopLayout';

const PDF_PATH = '/TylerRiccardiResume.pdf';
const PDF_VIEW_SRC = `${PDF_PATH}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`;
const IFRAME_TIMEOUT_MS = 6000;

const ResumeActions = () => (
  <p className="word95-pdf-actions">
    <a className="retro-mac-btn word95-icon-btn" href={PDF_PATH} target="_blank" rel="noopener noreferrer">
      Open
    </a>
    <a className="retro-mac-btn word95-icon-btn" href={PDF_PATH} download="TylerRiccardiResume.pdf">
      Download
    </a>
  </p>
);

const ReadmeResumeApp = () => {
  const [mobile, setMobile] = useState(() => (
    typeof window !== 'undefined' && isMobileViewport()
  ));
  const [iframeReady, setIframeReady] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const onResize = () => setMobile(isMobileViewport());
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, []);

  // Mobile browsers (esp. iOS) often blank PDF iframes. Skip the wait and offer Open.
  useEffect(() => {
    if (mobile) {
      setIframeReady(false);
      setLoadError(false);
      return undefined;
    }

    setIframeReady(false);
    setLoadError(false);
    const timer = window.setTimeout(() => {
      setLoadError(true);
    }, IFRAME_TIMEOUT_MS);

    return () => window.clearTimeout(timer);
  }, [mobile]);

  const showEmbed = !mobile && !loadError;

  return (
    <div className={`mac-content-inner readme-resume word95${mobile ? ' word95--mobile' : ''}`}>
      <div className="word95-menu-row" aria-label="Word menu bar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span className="word95-menu-extra">Insert</span>
        <span className="word95-menu-extra">Format</span>
        <span className="word95-menu-extra">Tools</span>
        <span className="word95-menu-extra">Table</span>
        <span className="word95-menu-active word95-menu-extra">Window</span>
        <span className="word95-menu-extra">Help</span>
      </div>

      <div className="word95-toolbar" aria-label="Resume actions">
        <a className="retro-mac-btn word95-icon-btn" href={PDF_PATH} download="TylerRiccardiResume.pdf">
          Save
        </a>
        <a className="retro-mac-btn word95-icon-btn" href={PDF_PATH} target="_blank" rel="noopener noreferrer">
          Open
        </a>
        <span className="word95-toolbar-separator word95-toolbar-extra"></span>
        <span className="word95-select word95-toolbar-extra">Normal</span>
        <span className="word95-select word95-font-select word95-toolbar-extra">Times New Roman</span>
        <span className="word95-select word95-toolbar-extra">12</span>
      </div>

      <div className="word95-ruler" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <span key={index}>{index}</span>
        ))}
      </div>

      <div className="word95-document-shell">
        {mobile && (
          <div className="word95-pdf-fallback">
            <p>Resume PDF</p>
            <p>Tap Open to view it (phones do not embed PDFs reliably).</p>
            <ResumeActions />
          </div>
        )}

        {!mobile && loadError && (
          <div className="word95-pdf-fallback">
            <p>Could not preview the PDF in this window.</p>
            <ResumeActions />
          </div>
        )}

        {showEmbed && (
          <>
            {!iframeReady && <div className="word95-pdf-loading">Loading document...</div>}
            <iframe
              className="word95-resume-frame"
              src={PDF_VIEW_SRC}
              title="Tyler Riccardi resume PDF"
              onLoad={() => {
                setIframeReady(true);
                setLoadError(false);
              }}
              style={iframeReady ? undefined : { position: 'absolute', opacity: 0, pointerEvents: 'none' }}
            />
          </>
        )}
      </div>

      <div className="word95-statusbar">
        <span>Page 1</span>
        <span className="word95-status-extra">Sec 1</span>
        <span>Words: Resume</span>
        <span className="word95-status-extra">Zoom: {mobile ? 'Fit' : '100%'}</span>
      </div>
    </div>
  );
};

export default ReadmeResumeApp;
