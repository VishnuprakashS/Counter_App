import { Badge, Divider, IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import TemporaryDrawer from './Drawer';



const Header = () => {
  return (
    <>
        <Toolbar>
            <IconButton>
                <TemporaryDrawer />
            </IconButton>
            <Typography sx={{ flexGrow: 1}} variant='h6'>Zaraa Medicines</Typography>
          <IconButton>
            <Badge badgeContent={8} color='error'></Badge>
            <NotificationsIcon />
        </IconButton>
          <IconButton>
            <AccountCircleIcon />
          </IconButton>
          
        </Toolbar>

        <Divider/>

        <Toolbar>
  <Typography variant="h6" sx={{ width: "100%", textAlign: "center" }}>
  ZARAA MEDICALS
  </Typography>
</Toolbar>

    </>

      
    

  )
}

export default Header