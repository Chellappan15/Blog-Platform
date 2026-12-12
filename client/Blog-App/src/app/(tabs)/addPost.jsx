import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { createPost } from '../../posts/api';

export default function CreatePostScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState('');
  const inFlight = useRef(false);

  async function handlePublish() {
    if (inFlight.current) return;
    const postTitle = title.trim();
    const postDescription = description.trim();
    if (!postTitle || !postDescription) {
      setError('Enter a title and description before publishing.');
      return;
    }

    inFlight.current = true;
    setError('');
    setPublishing(true);
    try {
      await createPost(postTitle, postDescription);
    } catch {
      setError('Could not confirm that your post was published. Your draft is still here.');
      return;
    } finally {
      inFlight.current = false;
      setPublishing(false);
    }

    setTitle('');
    setDescription('');
    Keyboard.dismiss();
    router.navigate({ pathname: '/(tabs)', params: { published: String(Date.now()) } });
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.screen}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.heading}>New article</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: publishing, busy: publishing }}
          disabled={publishing}
          onPress={handlePublish}
          style={[styles.publish, publishing && styles.dimmed]}
        >
          <Text style={styles.publishText}>{publishing ? 'Publishing…' : 'Publish'}</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        {error !== '' && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        <View>
          <Text style={styles.label}>Title</Text>
          <TextInput
            accessibilityLabel="Title"
            editable={!publishing}
            maxLength={100}
            onChangeText={setTitle}
            placeholder="Give your article a title"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={title}
          />
        </View>
        <View>
          <Text style={styles.label}>Description</Text>
          <TextInput
            accessibilityLabel="Description"
            editable={!publishing}
            multiline
            onChangeText={setDescription}
            placeholder="Write your article"
            placeholderTextColor="#94a3b8"
            style={[styles.input, styles.description]}
            value={description}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#1e293b',
  },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#f8fafc' },
  publish: {
    minHeight: 44,
    backgroundColor: '#4f46e5',
    paddingHorizontal: 16,
    borderRadius: 22,
    justifyContent: 'center',
  },
  publishText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  dimmed: { opacity: 0.6 },
  form: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 24, gap: 20 },
  label: { fontSize: 14, fontWeight: '700', color: '#e2e8f0', marginBottom: 8 },
  input: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
    fontSize: 16,
  },
  description: { minHeight: 220, lineHeight: 24, textAlignVertical: 'top' },
  error: { color: '#fda4af', fontSize: 15, lineHeight: 22 },
});
