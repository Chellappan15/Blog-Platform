import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

// Mock data representing posts created by the current user
const MY_POSTS = [
  {
    id: '1',
    title: 'Designing Interfaces That Feel Alive',
    tag: 'Design',
    status: 'Published',
    date: 'Updated 2 days ago',
    views: '1.2k views',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '2',
    title: 'The Future of Native App Development in 2026',
    tag: 'Tech',
    status: 'Published',
    date: 'Updated 1 week ago',
    views: '840 views',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60',
  },
  {
    id: '3',
    title: 'State Management Pitfalls to Avoid',
    tag: 'Development',
    status: 'Draft',
    date: 'Saved yesterday',
    views: '-',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60',
  },
];

export default function MyPostsScreen() {
  const handleEdit = (id: string) => {
    console.log('Edit post action triggered for ID:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete post action triggered for ID:', id);
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Stories</Text>
          <Text style={styles.headerSubtitle}>Manage your published articles and drafts</Text>
        </View>
      </View>

      {/* Posts Feed */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {MY_POSTS.map((post) => {
          const isPublished = post.status === 'Published';
          
          return (
            <View key={post.id} style={styles.postCard}>
              {/* Image & Status Tag overlay */}
              <View style={styles.imageContainer}>
                <Image source={{ uri: post.image }} style={styles.postImage} />
                <View style={[
                  styles.statusBadge,
                  isPublished ? styles.statusPublished : styles.statusDraft
                ]}>
                  <Text style={styles.statusText}>{post.status}</Text>
                </View>
              </View>

              {/* Main Text Content */}
              <View style={styles.postContent}>
                <View style={styles.tagWrapper}>
                  <Text style={styles.tagText}>#{post.tag.toLowerCase()}</Text>
                </View>
                
                <Text style={styles.postTitle} numberOfLines={2}>
                  {post.title}
                </Text>

                <Text style={styles.dateText}>{post.date}</Text>

                {/* Footer Metrics & Actions */}
                <View style={styles.cardFooter}>
                  <Text style={styles.viewsText}>{post.views}</Text>
                  
                  <View style={styles.actionGroup}>
                    <TouchableOpacity 
                      style={styles.actionButton} 
                      onPress={() => handleEdit(post.id)}
                    >
                      <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={[styles.actionButton, styles.deleteButton]} 
                      onPress={() => handleDelete(post.id)}
                    >
                      <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#1e293b',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  scrollContent: {
    padding: 24,
  },
  postCard: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  imageContainer: {
    position: 'relative',
    width: 100,
    height: 120,
  },
  postImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
  statusBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusPublished: {
    backgroundColor: 'rgba(16, 185, 129, 0.9)', 
  },
  statusDraft: {
    backgroundColor: 'rgba(245, 158, 11, 0.9)', 
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  postContent: {
    flex: 1,
    paddingLeft: 16,
    justifyContent: 'space-between',
  },
  tagWrapper: {
    alignSelf: 'flex-start',
  },
  tagText: {
    color: '#6366f1', 
    fontSize: 12,
    fontWeight: '700',
  },
  postTitle: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: 'bold',
    lineHeight: 20,
    marginTop: 4,
  },
  dateText: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  viewsText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '500',
  },
  actionGroup: {
    flexDirection: 'row',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#334155',
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)', 
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  editButtonText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButtonText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: '600',
  },
});