import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchFilter from './components/SearchFilter'
import ItemGrid from './components/ItemGrid'
import ReportModal from './components/ReportModal'
import { Item, Category } from './types'

function App() {
    const [items, setItems] = useState<Item[]>([
        { id: 1, title: 'Lost iPhone 13', category: 'Electronics', status: 'Lost', date: '2024-02-01', location: 'Central Park', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba3f21?w=400&auto=format' },
        { id: 2, title: 'Found Golden Retriever', category: 'Pets', status: 'Found', date: '2024-02-03', location: 'Downtown', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format' },
        { id: 3, title: 'Lost Car Keys', category: 'Keys', status: 'Lost', date: '2024-02-04', location: 'Library', image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&auto=format' },
    ])

    const [searchQuery, setSearchQuery] = useState('')
    const [filterCategory, setFilterCategory] = useState<Category>('All')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalType, setModalType] = useState<'Lost' | 'Found'>('Lost')

    const filteredItems = items.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter = filterCategory === 'All' || item.category === filterCategory
        return matchesSearch && matchesFilter
    })

    const openReportModal = (type: 'Lost' | 'Found') => {
        setModalType(type)
        setIsModalOpen(true)
    }

    const handleReport = (newItem: Item) => {
        setItems([newItem, ...items])
        setIsModalOpen(false)
    }

    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Hero onReportLost={() => openReportModal('Lost')} onReportFound={() => openReportModal('Found')} />
                <div className="content-section">
                    <SearchFilter
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        filterCategory={filterCategory}
                        setFilterCategory={setFilterCategory}
                    />
                    <ItemGrid items={filteredItems} />
                </div>
            </main>

            {isModalOpen && (
                <ReportModal
                    type={modalType}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleReport}
                />
            )}
        </div>
    )
}

export default App
