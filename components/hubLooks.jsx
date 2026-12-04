// Photo, role icon and flag for each hub, matched by country name.
export const hubLooks = {
  india: {
    photo: "/images/hub-india.webp",
    icon: "Boxes",
    flag: (
      <>
        <path fill="#ff9933" d="M0 0h60v20H0z" />
        <path fill="#fff" d="M0 20h60v20H0z" />
        <path fill="#138808" d="M0 40h60v20H0z" />
        <circle cx="30" cy="30" r="8" fill="none" stroke="#000080" strokeWidth="1.8" />
        <circle cx="30" cy="30" r="2" fill="#000080" />
        <path stroke="#000080" strokeWidth="0.8" d="M22 30h16M30 22v16M24.3 24.3l11.4 11.4M35.7 24.3 24.3 35.7" />
      </>
    ),
  },
  uae: {
    photo: "/images/hub-uae.webp",
    icon: "Handshake",
    flag: (
      <>
        <path fill="#00732f" d="M0 0h60v20H0z" />
        <path fill="#fff" d="M0 20h60v20H0z" />
        <path fill="#000" d="M0 40h60v20H0z" />
        <path fill="#d00" d="M0 0h18v60H0z" />
      </>
    ),
  },
  indonesia: {
    photo: "/images/hub-indonesia.webp",
    icon: "Leaf",
    flag: (
      <>
        <path fill="#ce1126" d="M0 0h60v30H0z" />
        <path fill="#fff" d="M0 30h60v30H0z" />
      </>
    ),
  },
};
