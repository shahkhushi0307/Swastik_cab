export const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.496 2 2 6.494 2 12.029c0 1.97.57 3.81 1.558 5.367L2.4 22l4.786-1.127c1.479.884 3.208 1.393 5.045 1.393 5.534 0 10.029-4.494 10.029-10.028S17.565 2 12.031 2zm0 18.257c-1.636 0-3.18-.456-4.51-1.25l-.323-.193-2.836.668.675-2.748-.21-.334A8.204 8.204 0 013.79 12.03c0-4.545 3.697-8.241 8.241-8.241 4.546 0 8.243 3.696 8.243 8.241 0 4.546-3.697 8.228-8.243 8.228zm4.516-6.182c-.248-.124-1.465-.724-1.692-.806-.228-.083-.393-.124-.559.124-.165.248-.642.806-.786.971-.145.166-.29.186-.538.062-.248-.124-1.048-.386-1.996-1.232-.738-.659-1.237-1.473-1.382-1.72-.145-.248-.016-.383.109-.506.112-.112.248-.29.373-.435.124-.145.166-.248.248-.414.083-.166.042-.311-.02-.435-.063-.124-.559-1.348-.766-1.847-.202-.486-.407-.42-.559-.427-.145-.008-.31-.01-.476-.01-.166 0-.435.062-.663.311-.228.248-.87.85-.87 2.073s.891 2.404 1.015 2.57c.125.166 1.753 2.678 4.248 3.756.594.256 1.057.41 1.419.525.597.19 1.14.163 1.569.099.479-.071 1.465-.599 1.672-1.177.207-.579.207-1.076.145-1.178-.062-.103-.228-.165-.476-.29z"/>
  </svg>
);

export const PhoneCallIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const SwastikBrandLogo = ({ className = "w-11 h-11" }: { className?: string }) => (
  <div className={`relative flex items-center justify-center rounded-xl bg-neutral-950 p-1 shadow-sm border border-neutral-800 ${className}`}>
    <img 
      src="/assets/swastik-logo.png" 
      alt="Swastik Cab Taxi Service official logo" 
      className="w-full h-full object-contain rounded-lg"
      width="44"
      height="44"
      loading="eager"
    />
  </div>
);
