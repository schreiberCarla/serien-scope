import React from 'react';
import Header from "../components/Header.tsx";
import SerienCard from "../components/SerienCard.tsx";
import {AppBar, Box, Button, Toolbar, Grid} from "@mui/material";
import Serienübersicht from "../components/Serienübersicht.tsx";
import useWatchlistStore from "../store/WatchlistStore.tsx";

const WatchlistScreen = () => {
    const {elements, removeElement, removeAll} = useWatchlistStore();
    return (
        <div>


            <Button color="inherit" onClick={() => removeAll()}>Clear All</Button>


            <Grid container justifyContent="space-between" alignItems="stretch">
                {elements.map((item, index) => (
                    <SerienCard key={index} data={item}/>
                ))}
            </Grid>

        </div>
    );
}

export default WatchlistScreen;