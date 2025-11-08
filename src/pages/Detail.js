import React from 'react'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { useWatchlist } from '../context/WatchlistContext'
import { toast } from 'react-toastify'


export default function Detail({ type = 'movie' }) {
const { id } = useParams()
const mediaType = type === 'movie' ? 'movie' : 'tv'
const { data, loading, error } = useApiFetch(() => tmdb.getDetails(mediaType, id), [id, mediaType])
const { add, remove, exists } = useWatchlist()


if (loading) return <LoadingSpinner />
if (error) return <ErrorMessage message={error} />
if (!data) return null


const title = data.title || data.name
const img = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : null
const inList = exists(data.id, mediaType)


const handleWatch = () => {
if (inList) { remove(data.id, mediaType); toast.info('Removed from watchlist') }
else { add({ id: data.id, media_type: mediaType, title, poster_path: data.poster_path, vote_average: data.vote_average, release_date: data.release_date || data.first_air_date }); toast.success('Added to watchlist') }
}


return (
<div className="md:flex gap-6">
<div className="md:w-1/3">
{img ? <img src={img} alt={title} className="w-full rounded" /> : <div className="w-full h-96 bg-gray-700 rounded flex items-center justify-center">No Image</div>}
</div>
<div className="md:flex-1">
<h1 className="text-3xl font-bold">{title}</h1>
<div className="text-gray-400 my-2">{data.tagline}</div>
<div className="my-4">
<strong>Overview</strong>
<p className="mt-2 text-gray-200">{data.overview}</p>
</div>
<div className="flex gap-3 items-center mt-4">
<button onClick={handleWatch} className="px-4 py-2 bg-indigo-600 rounded">{inList ? 'Remove from Watchlist' : 'Add to Watchlist'}</button>
<div className="text-sm text-gray-400">Rating: {data.vote_average}</div>
</div>


<section className="mt-6">
<h3 className="font-semibold">Genres</h3>
<div className="flex gap-2 mt-2 flex-wrap">
{data.genres?.map((g) => (
<span key={g.id} className="text-sm px-2 py-1 bg-gray-800 rounded">{g.name}</span>
))}
</div>
</section>


<section className="mt-6">
<h3 className="font-semibold">Cast (top)</h3>
<div className="flex gap-3 mt-3 overflow-x-auto">
{data.credits?.cast?.slice(0, 8).map((c) => (
<div key={c.cast_id || c.credit_id} className="w-28">
<img src={c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : 'https://via.placeholder.com/150'} alt={c.name} className="w-full rounded" />
<div className="text-sm mt-1">{c.name}</div>
</div>
))}
</div>
</section>
</div>
</div>
)
}