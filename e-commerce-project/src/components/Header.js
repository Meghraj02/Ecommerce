// import { Link, useNavigate } from 'react-router-dom';
// import { DataContext } from "../App";
// import { useContext } from 'react';
// import ShoppingCartIcon from"@mui/icons-material/ShoppingCart";
// import { Box, Tooltip, IconButton, Badge } from "@mui/material";

// export default function Header({st, onSearchEvent, onSort}){
//   // st is refereing typed text, onSearchEvent referent event which should run
//   // whenever typed
//   const {
//    IsLoggedIn,
//     currentUser,
//     setIsLoggedIn,
//     setcurrentUser,
//     cart = [],
//     totals = { totalItems: 0, uniqueItems: 0, subtotal: 0 },
//     clearCart
//   } = useContext(DataContext);

//   const navigate = useNavigate();
// let logoff = () => {
//   setcurrentUser({});
//   setIsLoggedIn(false);
//   clearCart();
//   navigate("/login");
// };
//  // Read everything from DataContext (falls back to empty object if not provided)

//   return(
//     <div style={{ backgroundColor:"#6aa0f7", height:"70px", width:"100%", display:"flex",  flexWrap:"wrap", justifyContent:"space-around" }}>
//         <div style={{ paddingLeft:"10px", paddingRight:"10px"}}>            
//            <p> Ecommerce <br/><span>
            
//           </span>
//            </p>
//         </div>
//         <div style={{marginTop:"20px"}}> 
//             Search <input type="text" style={{border:"none", width:"100px"}}
//             value={st} onInput={onSearchEvent}/>

//             Sort 
//             <input type="radio" name="sort" value="priceAsc" onChange={ (e)=>{onSort(e.target.value)}} /> Price-Asc
//             <input type="radio" name="sort" value="nameDesc" onChange={ (e)=>{onSort(e.target.value)}}/> Name-Desc
//         </div>
      
//         <div style={{ marginTop: "10px" }}>
//         {!IsLoggedIn && (
//           <>
//             <Link to="/home"><button>Home</button></Link>
//             <Link to="/signup"><button>Signup</button></Link>
//             <Link to="/login"><button>Login</button></Link>
//           </>
//         )}

//         {IsLoggedIn && (
//           <Box sx={{display:"flex",alignItems:"center",gap:2}}>
           
//             {currentUser?.role === "Role_User" && (
//               <Tooltip title={`${totals.uniqueItems} unique items • ${totals.totalItems} total`}>
//                 <IconButton
//                   aria-label="cart"
//                   size="large"
//                   color="inherit"
//                   component={Link}
//                   to="/checkout"
//                 >
//                     <Badge badgeContent={totals.totalItems} color="error" showZero={false}>
//                     <ShoppingCartIcon />
//                   </Badge>
//                 </IconButton>
//                </Tooltip>
              
//             )}
        
//             {/* Logout button for both users and admins */}
//             <button onClick={logoff}>Logout</button>
//           </Box>
//         )}
//       </div>
//     </div>
//   );

// }



import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { DataContext } from "../App";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  IconButton,
  Badge,
  Tooltip,
  Stack
} from "@mui/material";

export default function Header({ st, onSearchEvent, onSort }) {
  const {
    IsLoggedIn,
    currentUser,
    setIsLoggedIn,
    setcurrentUser,
    totals = { totalItems: 0, uniqueItems: 0, subtotal: 0 },
    clearCart,
  } = useContext(DataContext);

  const navigate = useNavigate();

  const logoff = () => {
    setcurrentUser({});
    setIsLoggedIn(false);
    clearCart();
    navigate("/login");
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo / Title */}
        <Typography variant="h5" component={Link} to="/" sx={{ textDecoration: "none", color: "white" }}>
          Ecommerce
        </Typography>

        {/* Search & Sort */}
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search..."
            value={st}
            onInput={onSearchEvent}
            sx={{ backgroundColor: "white", borderRadius: 1 }}
          />

          <RadioGroup row onChange={(e) => onSort(e.target.value)} defaultValue="">
            <FormControlLabel value="priceAsc" control={<Radio size="small" />} label="Price ↑" sx={{ color: "white" }} />
            <FormControlLabel value="nameDesc" control={<Radio size="small" />} label="Name ↓" sx={{ color: "white" }} />
          </RadioGroup>
        </Stack>

        {/* User Links / Cart */}
        <Stack direction="row" spacing={2} alignItems="center">
          {!IsLoggedIn ? (
            <>
              <Button component={Link} to="/home" variant="contained" color="secondary">Home</Button>
              <Button component={Link} to="/signup" variant="contained" color="secondary">Signup</Button>
              <Button component={Link} to="/login" variant="contained" color="secondary">Login</Button>
            </>
          ) : (
            <>
              {currentUser?.role === "Role_User" && (
                <Tooltip title={`${totals.uniqueItems} unique items • ${totals.totalItems} total`}>
                  <IconButton component={Link} to="/checkout" color="inherit">
                    <Badge badgeContent={totals.totalItems} color="error">
                      <ShoppingCartIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>
              )}
              <Button variant="contained" color="error" onClick={logoff}>Logout</Button>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
