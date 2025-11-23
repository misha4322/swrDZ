import UserProfile from './components/UserProfile'
import PostList from './components/PostList'
import InfinitePostList from './components/InfinitePostList'
import AddPostForm from './components/AddPostForm'
import SearchPosts from './components/SearchPosts'

export default function Home() {
  return (
    <div className="container">
      <h1>SWR файл с заданиями </h1>


      <section>
        <h2>Профиль пользователя (ДЗ 1)</h2>
        <UserProfile id="1" />
      </section>

      <section>
        <h2> Список постов с обновлением (ДЗ 1)</h2>
        <PostList />
      </section>

      <section>
        <h2>3. Добавление поста с оптимистичным обновлением (ДЗ 2)</h2>
        <AddPostForm />
      </section>

      <section>
        <h2> Бесконечная лента с кнопкой "Загрузить еще" (ДЗ 2)</h2>
        <InfinitePostList />
      </section>

      <section>
      <h2> Реализация поиска с debounce (ДЗ 3)</h2>
        <SearchPosts />
      </section>
    </div>
  )
}