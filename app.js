// 博客数据
const posts = [
  {
    id: 1,
    title: "Go语言并发编程实战",
    date: "2026-03-10",
    excerpt: "深入理解Goroutine和Channel，学习Go语言并发编程的核心概念...",
    content: `## 深入理解Go并发

Go语言的并发模型是其最强大的特性之一。本文将带你深入理解Goroutine和Channel。

### Goroutine

Goroutine是由Go运行时管理的轻量级线程：

\`\`\`go
go func() {
    // 并发执行的任务
}()
\`\`\`

### Channel

Channel是Goroutine之间的通信机制：

\`\`\`go
ch := make(chan int)
go func() {
    ch <- 42
}()
value := <-ch
\`\`\`

### 总结

Go的并发哲学：不要通过共享内存来通信，而是通过通信来共享内存。`,
    tags: ["Go", "并发", "后端"]
  },
  {
    id: 2,
    title: "Docker容器化部署完整指南",
    date: "2026-03-05",
    excerpt: "从零开始学习Docker，掌握容器化部署的核心技术...",
    content: `## Docker入门

Docker让应用部署变得简单高效。本文介绍Docker的核心概念和实战技巧。

### 什么是Docker？

Docker是一个开源的容器化平台，可以将应用及其依赖打包成轻量级的容器。

### 常用命令

\`\`\`bash
# 构建镜像
docker build -t myapp .

# 运行容器
docker run -d -p 8080:80 myapp

# 查看运行中的容器
docker ps
\`\`\`

### Dockerfile最佳实践

1. 使用多阶段构建减小镜像体积
2. 合理使用.dockerignore
3. 最小化层数`,
    tags: ["Docker", "DevOps", "容器"]
  },
  {
    id: 3,
    title: "Rust所有权系统详解",
    date: "2026-02-28",
    excerpt: "理解Rust独特的 Ownership 概念，写出安全的内存管理代码...",
    content: `## Rust所有权系统

Rust的最大特点是其所有权系统，这让它无需GC也能保证内存安全。

### 所有权规则

1. 每个值有一个所有者
2. 同一时间只能有一个所有者
3. 当所有者离开作用域，值被丢弃

\`\`\`rust
let s1 = String::from("hello");
let s2 = s1; // s1的所有权转移给s2
// println!("{}", s1); // 错误：s1已失效
\`\`\`

### 借用

借用允许在不获取所有权的情况下使用值：

\`\`\`rust
fn calculate(s: &String) -> usize {
    s.len()
}
\`\`\``,
    tags: ["Rust", "系统编程", "内存安全"]
  },
  {
    id: 4,
    title: "RESTful API设计原则",
    date: "2026-02-20",
    excerpt: "如何设计清晰、易用的RESTful接口...",
    content: `## RESTful API设计

良好的API设计能大大提升开发者体验。

### 基本原则

1. **资源导向**：使用名词而非动词
2. **使用HTTP方法**：GET/POST/PUT/DELETE
3. **状态码正确**：200/201/404/500等
4. **版本管理**：/api/v1/users

### 示例

\`\`\`
GET    /api/v1/posts      # 获取文章列表
GET    /api/v1/posts/1    # 获取单篇文章
POST   /api/v1/posts      # 创建文章
PUT    /api/v1/posts/1    # 更新文章
DELETE /api/v1/posts/1    # 删除文章
\`\`\``,
    tags: ["API", "后端", "架构"]
  }
];

// 自动生成标签导航
function generateTags() {
  const tagCount = {};
  
  posts.forEach(post => {
    post.tags.forEach(tag => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });

  const tagsCloud = document.getElementById('tagsCloud');
  const sortedTags = Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1]); // 按文章数量排序

  sortedTags.forEach(([tag, count]) => {
    const tagEl = document.createElement('span');
    tagEl.className = 'tag';
    tagEl.textContent = `${tag} (${count})`;
    tagEl.onclick = () => filterByTag(tag);
    tagsCloud.appendChild(tagEl);
  });
}

// 按标签筛选
function filterByTag(tag) {
  const postsList = document.getElementById('postsList');
  const filtered = tag ? posts.filter(p => p.tags.includes(tag)) : posts;
  renderPosts(filtered);
  
  // 更新标签激活状态
  document.querySelectorAll('.tags-cloud .tag').forEach(t => {
    t.classList.toggle('active', t.textContent.startsWith(tag));
  });
}

// 渲染文章列表
function renderPosts(postsToRender) {
  const postsList = document.getElementById('postsList');
  
  // 按时间倒序排序
  const sorted = [...postsToRender].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  postsList.innerHTML = sorted.map(post => `
    <article class="post-card">
      <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
      <div class="post-meta">
        <span class="date">📅 ${post.date}</span>
        <span class="tags">🏷️ ${post.tags.join(', ')}</span>
      </div>
      <p class="post-excerpt">${post.excerpt}</p>
      <div class="post-tags">
        ${post.tags.map(t => `<span class="tag" onclick="filterByTag('${t}')">${t}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  generateTags();
  renderPosts(posts);
});
