useEffect(() => {
  // Handle direct hash on page load
  if (window.location.hash === "#video-consultation-form") {
    setActiveTab("video");
  }

  // Handle Hero button click via custom event
  const handleOpenVideo = () => setActiveTab("video");
  window.addEventListener("openVideoTab", handleOpenVideo);

  return () => window.removeEventListener("openVideoTab", handleOpenVideo);
}, []);