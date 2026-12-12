import { Link, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { formatPostDate } from '../../posts/api';
import { usePosts } from '../../posts/usePosts';

export default function BlogLandingScreen() {
  const { published } = useLocalSearchParams();
  const [search, setSearch] = useState('');
  const { posts, loading, error, reload } = usePosts();

  useEffect(() => {
    if (published) setSearch('');
  }, [published]);

  const query = search.trim().toLowerCase();
  const visiblePosts = (posts ?? []).filter(({ title, description }) =>
    title.toLowerCase().includes(query) || description.toLowerCase().includes(query)
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.heading}>Latest posts</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: loading }}
          disabled={loading}
          onPress={reload}
          style={styles.action}
        >
          <Text style={[styles.actionText, loading && styles.dimmed]}>Refresh</Text>
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <TextInput
          accessibilityLabel="Search posts"
          autoCapitalize="none"
          onChangeText={setSearch}
          placeholder="Search posts"
          placeholderTextColor="#94a3b8"
          returnKeyType="search"
          style={styles.searchInput}
          value={search}
        />
        {search !== '' && (
          <Pressable accessibilityLabel="Clear search" accessibilityRole="button" onPress={() => setSearch('')} style={styles.action}>
            <Text style={styles.actionText}>Clear</Text>
          </Pressable>
        )}
      </View>

      {error && (
        <View style={styles.notice}>
          <Text accessibilityRole="alert" style={styles.message}>Could not load posts.</Text>
          <Pressable accessibilityRole="button" onPress={reload} style={styles.action}>
            <Text style={styles.actionText}>Try again</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        contentContainerStyle={styles.list}
        data={visiblePosts}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(post) => String(post.id)}
        onRefresh={reload}
        refreshing={loading && posts !== null}
        ListEmptyComponent={
          loading && posts === null ? (
            <ActivityIndicator accessibilityLabel="Loading posts" color="#7dd3fc" style={styles.loading} />
          ) : !error && !loading ? (
            <Text style={styles.message}>{query ? 'No posts match your search.' : 'No posts yet. Publish one from Add Post.'}</Text>
          ) : null
        }
        renderItem={({ item }) => {
          const date = formatPostDate(item.date);
          return (
            <Link href={{ pathname: '/post', params: { id: String(item.id) } }} asChild>
              <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
                {date !== '' && <Text style={styles.date}>{date}</Text>}
                <Text accessibilityRole="header" numberOfLines={2} style={styles.title}>{item.title}</Text>
                <Text numberOfLines={3} style={styles.excerpt}>{item.description}</Text>
              </Pressable>
            </Link>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  heading: { color: '#f8fafc', fontSize: 28, fontWeight: 'bold' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginVertical: 16,
    borderColor: '#334155',
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: '#1e293b',
  },
  searchInput: { flex: 1, color: '#f8fafc', padding: 14, fontSize: 16 },
  action: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10 },
  actionText: { color: '#7dd3fc', fontWeight: '700' },
  dimmed: { opacity: 0.55 },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
  },
  message: { color: '#cbd5e1', fontSize: 16, lineHeight: 24 },
  list: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 24, gap: 12 },
  loading: { marginTop: 24 },
  card: { backgroundColor: '#1e293b', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#334155' },
  pressed: { backgroundColor: '#334155' },
  date: { color: '#94a3b8', fontSize: 13, marginBottom: 6 },
  title: { color: '#f8fafc', fontSize: 20, fontWeight: '700', marginBottom: 6 },
  excerpt: { color: '#cbd5e1', fontSize: 15, lineHeight: 23 },
});
