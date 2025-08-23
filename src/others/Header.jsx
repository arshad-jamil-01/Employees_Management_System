import React  from "react";

const Header = (props) => {

 
  const logOutUser = ()=>{
     localStorage.setItem("loggedInUser", "");
     props.changeUser("")
    // window.location.reload();
  }

  return (
    <>
      <div className="main">
        <div className="flex items-end justify-between p-6 ">
          <h1 className="text-2xl font-extralight">
            Hello <br /> <span className="text-3xl font-medium">{props.data?.firstName ? props.data.firstName : ""}👋</span>
          </h1>
          <button onClick={logOutUser} className="px-2 py-1 rounded bg-red-900 cursor-pointer active:scale-95 font-medium ">
            Log Out
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
