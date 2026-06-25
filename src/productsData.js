const products = [
    {
    id:"1",
    name:"Spanner",
    price:"200",
    image:"https://imgs.search.brave.com/Iq_6C8zS10e5WQUg5PeLscKPlSUn_B1WzUTAHCP7uO4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi93cmVu/Y2gtc3Bhbm5lci03/ODE2MzQ2LmpwZw",
    description:"Cast iron spanner"
    },
    {
    id:"2",
    name:"Laptop",
    price:"50000",
    image:"https://imgs.search.brave.com/Mk9t5OHG6zC3KLw6jiqhXE3eHwaO0mjADiQKk3tPlrY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2ODE1NjY5/MjUyNDYtY2M1ODRh/NDRkN2ZlP2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZhdXRvPWZvcm1h/dCZmaXQ9Y3JvcCZp/eGxpYj1yYi00LjEu/MCZpeGlkPU0zd3hN/akEzZkRCOE1IeHpa/V0Z5WTJoOE1YeDhi/R0Z3ZEc5d2MzeGxi/bnd3Zkh3d2ZIeDhN/QT09",
    description:"Perfect laptop for everyday use"
    },
    {
    id:"3",
    name:"Luffy",
    price:"1000",
    image:"https://imgs.search.brave.com/rNVmmMkScYAH2AVrOFeMmIVoSSf4jiiX9bK6GBq3hUc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFXV2JrSTZhYkwu/anBn",
    description:"Luffy GEAR 5 action figure"
    },
    {
    id:"4",
    name:"Mouse",
    price:"1",
    image:"https://imgs.search.brave.com/JriK0EZdogh3uXZ9dE2qjkwR4WV8e6RqJRcSM2wqTZI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTA2/Mzk2NDA2L3Bob3Rv/L2Zyb250LXZpZXct/b2Ytd29vZC1tb3Vz/ZS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9dDMtZWNfdTFo/bVNyR2FWX0tEUTZX/TjY5eHZVWExuUml0/aHVqVXVMVlBNdz0",
    description:"Normal House Mouse"
    },
    {
    id:"5",
    name:"Cockroach",
    price:"10",
    image:"https://imgs.search.brave.com/lq2lW-3R5eKSMVqFzg61WBaNtppRX9soFzYYfYnmnIM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9naWFu/dC1wZXBwZXJlZC1j/b2Nrcm9hY2gtYXJj/aGltYW5kcml0YS10/ZXNzZWxhdGEtaXNv/bGF0ZWQtd2hpdGUt/YmFja2dyb3VuZC00/NTY0NDEyNzYuanBn",
    description:"Live cockroach"
    },
    {
    id:"6",
    name:"Lizard",
    price:"10",
    image:"https://imgs.search.brave.com/AZVkPcbKJa5Q00XBdRTTmNDeckxgeA-acpBH021JVp0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2UyLzE2/LzcxL2UyMTY3MTRh/YzIwMWI0MTM5NjQ0/OGRlODkwMTg3Y2U1/LmpwZw",
    description:"Vey tiny lizard"
    },
    {
    id:"7",
    name:"Blob fish",
    price:"1000000",
    image:"https://imgs.search.brave.com/bx252L0XyFnhdoKkKrSLJeVPXXbDek_SnTdPE5GPiIY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9vY3Rv/cHVzLm9yZy5uei9z/aXRlcy9kZWZhdWx0/L2ZpbGVzL3N0eWxl/cy9ub2RlX2Z1bGwv/cHVibGljL2Jsb2Jm/aXNoLmpwZz9pdG9r/PWJiLTJqQ01L",
    description:"Very live Blob fish"
    },
    {
    id:"8",
    name:"Racoon",
    price:"-100",
    image:"https://imgs.search.brave.com/Hz-zfEthVsxe7sOPvF-rAHbHRMbkNbbiHRMWrzD_LTM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjI3/OTM4MTkzMy9waG90/by9pbi1mbGlnaHQt/dS1zLXByZXNpZGVu/dC1kb25hbGQtdHJ1/bXAtc3BlYWtzLXdp/dGgtcmVwb3J0ZXJz/LXdoaWxlLWFib2Fy/ZC1haXItZm9yY2Ut/b25lLWVuLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1hVGJY/Ri1rRlZLSHphc2FU/Vzcza3R0Qm44RmxM/UzlKNlhTYnVCQmQ3/VlUwPQ",
    description:"White guy with a racoon hairstyle"
    },
    {
    id:"9",
    name:"Watch",
    price:"100",
    image:"https://imgs.search.brave.com/b_qbv1HkjWLUR-fqxPu63rImk-KOqAxwiIi02wvopMU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC9j/ZmNiNWYyMjc5ODA2/MTMuWTNKdmNDd3hN/emd3TERFd09EQXNN/alEyTERBLnBuZw",
    description:"Ben 10 alien watch"
    }
];
export default products;