const params = new URLSearchParams(window.location.search);
const projectId = parseInt(params.get("id"));

const project = projects.find(p => p.id === projectId);
const container = document.getElementById("project-details-container");

if (!project) {
    container.innerHTML = "<h3>Project not found</h3>";
} else {
    container.innerHTML = `
        <div class="project-details-content">
        
          <!-- ROW 1 : Cover + Details -->
          <div class="row align-items-center mb-10">
        
            <!-- Cover Image -->
            <div class="col-lg-6 mb-4 mb-lg-0">
              <div class="project-details-img">
                <img src="${project.coverImage}" alt="${project.title}" class="img-fluid">
              </div>
            </div>
        
            <!-- Project Info -->
            <div class="col-lg-6">
              <div class="project-details-items mb-1">
                ${detailItem("fa-user", "Client", project.client)}
                ${detailItem("fa-layer-group", "Category", project.category)}
                ${detailItem("fa-calendar-days", "Date", project.date)}
                ${detailItem("fa-location-dot", "Address", project.address)}
              </div>
        
              <h3 class="details-title my-20 mt-3">${project.description.introTitle}</h3>
        
              ${project.description.introText
                .map(p => `<p class="mb-20">${p}</p>`)
                .join("")}
            </div>
        
          </div>
        
          <!-- ROW 2 : Content + Gallery -->
          <div class="row project-details-wrap p-0">
                
            <!-- Gallery -->
            <div class="d-flex gap-2">
              ${project.gallery.map(img => `
                  <div class="details-thumb col-12 col-md-2 col-lg-4 mb-20">
                    <img src="${img}" alt="project" class="img-fluid">
                  </div>
                `).join("")}
            </div>
            
            <!-- Text Sections -->
            <div class="d-flex mb-4 mb-lg-0 gap-2">
              ${section("The Challenge", project.description.challenge)}
              ${section("The Solution", project.description.solution)}
              ${section("The Result", project.description.result)}
            </div>
        
          </div>
        
          <!-- TAGS -->
          <div class="tags mt-40">
            <ul class="tag-list tag-chips">
              ${project.tags.map(tag => `
                <li><a href="#">${tag}</a></li>
              `).join("")}
            </ul>
          </div>
        
        </div>
        `;
}

function detailItem(icon, label, value) {
    return `
    <div class="project-details-item">
      <div class="icon"><i class="fa-solid ${icon}"></i></div>
      <div class="content">
        <span>${label}</span>
        <h4 class="item-title">${value}</h4>
      </div>
    </div>
  `;
}

function section(title, content) {
    return `
    <div class="details-item col-4 text-center">
      <h3 class="details-title">${title}</h3>
      <p>${content}</p>
    </div>
  `;
}
