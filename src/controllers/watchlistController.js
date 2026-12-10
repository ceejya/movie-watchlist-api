import { prisma } from "../config/db.js"

const addToWatchList = async (req, res)=> {
    const { movieId, status, rating, notes } = req.body

    // verify movies
    const movie = await prisma.movie.findUnique({
        where: { id: movieId}
    })

    if (!movie) {
        return res.status(404).json({ error: "Movies not found"})     
    }

    const existingInWatchlist = await prisma.watchlistItem.findUnique({
        where: { 
            userId_movieId: {
            userId: req.user.id,
            movieId: movieId,
        } },
    }) 


    if (existingInWatchlist) {
        return res.status(409).json({ error: "Movie already exists in watchlist" })
    }

    const watchlistItem = await prisma.watchlistItem.create({
        data:{
            userId: req.user.id,
            movieId,
            status: status || "PLANNED",
            rating,
            notes, 
        }                                                    
    })
    res.status(201).json({ status: "success", 
        data: {
            watchlistItem,
        }
    })


}

const removeFromWatchList = async (req, res) => {
    const { id } = req.params

    const watchlistItem = await prisma.watchlistItem.findUnique({
        where: { id: req.params.id }
    })

    if(!watchlistItem){
        return res.status(404).json({ error: "watchlist item not found"})
    }
    if( watchlistItem.userId !== req.user.id){
        return res.status(404).json({ error: "Not allowed to delet this watchlist item" })

    }
    await prisma.watchlistItem.delete({
        where: { id: req.params.id}
    })

    res.status(200).json({ status: "success", message: "Movie removed from watchlist"  })
}

const updateWatchlistItem = async (req, res)=> {
    const {status, rating, notes} = req.body

    const watchlistItem = await prisma.watchlistItem.findUnique({
        where: { id: req.params.id }
    })

    if(!watchlistItem){
        return res.status(404).json({ error: "watchlist item not found"})
    }
    if( watchlistItem.userId !== req.user.id){
        return res.status(404).json({ error: "Not allowed to update thus watchlist item" })

    }

}

export { addToWatchList, removeFromWatchList, updateWatchlistItem }
