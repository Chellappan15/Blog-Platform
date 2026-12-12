import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatPostDate } from '../posts/api';
import { usePosts } from '../posts/usePosts';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams();
  const { posts, loading, error, reload } = usePosts();
  const post = posts?.find((entry) => String(entry.id) === id);
  const date = formatPostDate(post?.date);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={goBack} style={styles.action}>
        <Text style={styles.actionText}>Back to feed</Text>
      </Pressable>

      {post ? (
        <View>
          {date !== '' && <Text style={styles.date}>{date}</Text>}
          <Text accessibilityRole="header" selectable style={styles.title}>{post.title}</Text>
          <Text selectable style={styles.body}>{post.description}</Text>
        </View>
      ) : loading ? (
        <ActivityIndicator accessibilityLabel="Loading post" color="#7dd3fc" />
      ) : error ? (
        <View>
          <Text accessibilityRole="alert" style={styles.body}>Could not load this post.</Text>
          <Pressable accessibilityRole="button" onPress={reload} style={styles.action}>
            <Text style={styles.actionText}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={styles.body}>This post could not be found.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f172a' },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 24, gap: 20 },
  action: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  actionText: { color: '#7dd3fc', fontWeight: '700' },
  date: { color: '#94a3b8', fontSize: 14, marginBottom: 8 },
  title: { color: '#f8fafc', fontSize: 32, fontWeight: 'bold', marginBottom: 20 },
  body: { color: '#e2e8f0', fontSize: 17, lineHeight: 28 },
});
