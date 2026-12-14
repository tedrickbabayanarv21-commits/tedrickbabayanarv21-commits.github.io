/* Site details and portfolio entries. */

window.SITE = {
  name: "Tedrick Babayanarv",

  showPlaceholders: false,

  email: "tedrick.babayanarv@mail.utoronto.ca",

  linkedin: "https://www.linkedin.com/in/tedrick-babayanarv/",

  links: [],

  resume: {
    available: false,
    file: "assets/docs/resume/Tedrick-Babayanarv-Resume.pdf",
    updated: ""
  }
};

window.ENTRIES = [
  {
    id: "steel-building",
    number: "01",
    published: true,
    title: "Multi-Storey Steel Building Design",
    context: "CIV312 — Steel and Timber Design",
    year: "Third Year — Fall 2026",
    type: "Collaborative Structural Design",
    url: "projects/steel-building.html",
    cover: "assets/img/projects/steel-building/model-geometry-plot.png",
    coverAlt: "Three-dimensional model of the two-storey steel building: columns, beams, braces and roof trusses",
    coverContain: true,
    summary: "Two-storey structural steel building with gravity framing, a moment-resisting frame and a concentrically braced frame, designed to CSA S16-24 with NBC 2020 load combinations.",
    facts: ["Truss redesign", "Member design", "ETABS verification", "Brace connection C3"]
  },
  {
    id: "survey-camp",
    number: "02",
    published: true,
    title: "Engineering Survey Camp",
    context: "CME358 — Civil and Mineral Practicals",
    year: "Third Year — Summer 2026",
    type: "Practical Engineering Fieldwork",
    url: "projects/survey-camp.html",
    cover: "assets/img/projects/survey-camp/cover.jpg",
    coverAlt: "Murals of a surveyor and a miner on the bunkhouse beams at Survey Camp, Gull Lake, Ontario",
    summary: "Eleven days of practical fieldwork at Gull Lake, Ontario: a total-station topographic survey of Yellow Cliff and highway curve surveying, each developed into a scaled engineering drawing.",
    facts: ["Topographic Mapping — Yellow Cliff", "Highway Curve Surveying", "Total stations"]
  },
  {
    id: "bim-cost-estimation",
    number: "03",
    published: true,
    title: "BIM Quantity Takeoff & Cost Estimation",
    context: "Revit · RSMeans · Excel",
    year: "October 2025",
    type: "Construction Management · Cost Estimating",
    url: "projects/bim-cost-estimation.html",
    cover: "assets/img/projects/bim-cost-estimation/cover.png?v=2",
    coverAlt: "Bar chart of the construction cost estimate: walls $33,319, floors $8,201, doors $6,256 and windows $3,938, for a total of $51,715",
    coverContain: true,
    summary: "This project involved developing a defensible construction cost estimate for a residential building using Revit, RSMeans, and Excel.",
    facts: [
      "Revit",
      "RSMeans",
      "Excel"
    ]
  },
  {
    id: "tsf-seepage-analysis",
    number: "04",
    published: true,
    title: "Tailings Storage Facility Seepage Analysis",
    context: "CME321 — Geotechnical Engineering I",
    year: "October 2026",
    type: "Geotechnical Engineering · Numerical Modelling",
    url: "projects/tsf-seepage-analysis.html",
    cover: "assets/img/projects/tsf-seepage-analysis/cover.png",
    coverAlt: "Slide2 total head contours and flow lines through the tailings, starter dyke and foundation",
    coverContain: true,
    summary: "A finite element seepage model of an upstream tailings dam in Rocscience Slide2, used to set how far the tailings pond must stay from the dam face to keep the face dry.",
    facts: [
      "Rocscience Slide2",
      "Finite element seepage",
      "Design optimization"
    ]
  },
  {
    id: "port-credit-go-parking",
    number: "05",
    published: true,
    title: "Port Credit GO Parking Expansion",
    context: "Mississauga, Ontario",
    year: "October 2025",
    type: "Infrastructure Design · Individual Project",
    url: "projects/port-credit-go-parking.html",
    cover: "assets/img/projects/port-credit-go-parking/cover.jpg",
    coverAlt: "Surface parking lot at Port Credit GO Station",
    summary: "Port Credit GO Station faces limited parking capacity during peak periods, with existing surface lots unable to consistently meet commuter demand.",
    facts: [
      "Design alternatives",
      "Evaluation criteria",
      "Parking structures"
    ]
  },
  {
    id: "ttc-operating-speed",
    number: "06",
    published: true,
    title: "TTC Transit Operating Speed Analysis",
    context: "Toronto, Ontario",
    year: "January 2026",
    type: "Transportation · Data Analysis",
    url: "projects/ttc-operating-speed.html",
    cover: "assets/img/projects/ttc-operating-speed/cover.png?v=1",
    coverAlt: "Schematic of the two TTC routes as lines of stops, with one segment between consecutive stops highlighted",
    coverContain: true,
    summary: "This project used Python to calculate and compare scheduled operating speeds on two TTC routes, the 17 Birchmount bus and the 501 Queen streetcar, from GTFS schedule data.",
    facts: [
      "Python and Pandas",
      "TTC GTFS schedule data",
      "Matplotlib boxplots"
    ]
  },
  {
    id: "scadding-court-garden",
    number: "07",
    published: true,
    title: "Scadding Court Community Centre Agricultural Beautification",
    context: "Toronto, Ontario",
    year: "March 2025",
    type: "Community Design · Team Project",
    url: "projects/scadding-court-garden.html",
    cover: "assets/img/projects/scadding-court-garden/cover.png",
    coverAlt: "Dimensioned sketch of the selected trellis fence and gate with a welcome sign",
    coverContain: true,
    summary: "Scadding Court Community Centre’s urban agriculture program provides community members with access to garden plots, resources, and gardening education.",
    facts: [
      "Design alternatives",
      "Design sketches",
      "Stakeholder research"
    ]
  },
  {
    id: "construction-ergonomics",
    number: "08",
    published: true,
    title: "Construction Ergonomic Risk Assessment Using Motion Capture",
    context: "Toronto, Ontario",
    year: "December 2025",
    type: "Construction Safety · Team Project",
    url: "projects/construction-ergonomics.html",
    cover: "assets/img/projects/construction-ergonomics/cover.png",
    coverAlt: "Motion-capture figures showing a forward-bending lifting posture and an upright neutral posture",
    coverContain: true,
    summary: "This project focused on evaluating ergonomic risk in construction work using motion-capture data and the Rapid Entire Body Assessment (REBA) method.",
    facts: [
      "Motion capture",
      "REBA assessment",
      "Construction safety"
    ]
  },
  {
    id: "geological-modelling",
    number: "09",
    published: true,
    title: "3D Geological Modelling & Structural Interpretation",
    context: "Visible Geology",
    year: "April 2025",
    type: "Geology · Subsurface Modelling",
    url: "projects/geological-modelling.html",
    cover: "assets/img/projects/geological-modelling/cover.png",
    coverAlt: "Three-dimensional geological block model with tilted strata, a dike, a fault and an erosional valley",
    coverContain: true,
    summary: "This project involved constructing and interpreting a 3D geological model representing a sequence of sedimentary deposition, igneous intrusion, tectonic deformation, erosion, faulting, and later deposition.",
    facts: [
      "3D modelling",
      "Cross-sections",
      "Structural geology"
    ]
  },
  {
    id: "don-river-hec-hms",
    number: "10",
    published: true,
    title: "Don River Watershed Hydrological Modelling",
    context: "Toronto, Ontario",
    year: "March 2026",
    type: "Water Resources · Hydrological Modelling",
    url: "projects/don-river-hec-hms.html",
    cover: "assets/img/projects/don-river-hec-hms/cover.png",
    coverAlt: "HEC-HMS subbasin results for the June 2023 storm: precipitation, losses and outflow hydrograph",
    coverContain: true,
    summary: "This project involved developing and calibrating a hydrological model of the Don River Watershed to simulate the rainfall-runoff response of a June 2023 storm event.",
    facts: [
      "HEC-HMS",
      "Model calibration",
      "Rainfall-runoff"
    ]
  },
  {
    id: "danube-water-balance",
    number: "11",
    published: true,
    title: "Danube River Basin Water Balance Analysis",
    context: "Danube River Basin, Europe",
    year: "April 2026",
    type: "Water Resources · GIS Analysis",
    url: "projects/danube-water-balance.html",
    cover: "assets/img/projects/danube-water-balance/cover.png",
    coverAlt: "Maps of the Danube River Basin showing 2015 actual evapotranspiration and precipitation",
    coverContain: true,
    summary: "This project evaluated the 2015 water balance of the Danube River Basin using precipitation and actual evapotranspiration data within ArcGIS Pro.",
    facts: [
      "ArcGIS Pro",
      "Water balance",
      "Raster analysis"
    ]
  },
  {
    id: "kledo-creek-watershed",
    number: "12",
    published: true,
    title: "Kledo Creek Watershed Delineation",
    context: "Kledo Creek, British Columbia",
    year: "February 2026",
    type: "Water Resources · GIS Analysis",
    url: "projects/kledo-creek-watershed.html",
    cover: "assets/img/projects/kledo-creek-watershed/map-flow-direction.jpg",
    coverAlt: "Flow-direction raster of the Kledo Creek area with the delineated watershed boundary",
    coverContain: true,
    summary: "This project focused on delineating the Kledo Creek watershed in northern British Columbia using digital elevation data and ArcGIS Pro.",
    facts: [
      "ArcGIS Pro",
      "DEM processing",
      "Watershed delineation"
    ]
  },
  {
    id: "toronto-precipitation",
    number: "13",
    published: true,
    title: "Spatial Precipitation Analysis",
    context: "Toronto, Ontario",
    year: "March 2026",
    type: "Water Resources · Individual Project",
    url: "projects/toronto-precipitation.html",
    cover: "assets/img/projects/toronto-precipitation/cover.png",
    coverAlt: "Maps of Toronto showing an IDW precipitation surface and Thiessen polygons around the rain gauges",
    coverContain: true,
    summary: "This project analyzed the spatial distribution of precipitation across Toronto using rain-gauge data and ArcGIS Pro.",
    facts: [
      "ArcGIS Pro",
      "IDW interpolation",
      "Thiessen polygons"
    ]
  },
  {
    id: "vancouver-urban-metabolism",
    number: "14",
    published: true,
    title: "Urban Metabolism Analysis & Infrastructure Improvements — Vancouver",
    context: "Vancouver, British Columbia",
    year: "November 2025",
    type: "Sustainable Infrastructure · Individual Project",
    url: "projects/vancouver-urban-metabolism.html",
    cover: "assets/img/projects/vancouver-urban-metabolism/cover.png?v=3",
    coverAlt: "Diagram of the City of Vancouver with per-person energy and clean water inputs and greenhouse-gas output",
    coverContain: true,
    summary: "This project analyzed Vancouver’s urban metabolism by examining how the city consumes and moves key resources such as energy, water, fuel, and materials, and how those inputs translate into outputs including wastewater, solid waste, and greenhouse-gas emissions.",
    facts: [
      "Urban metabolism",
      "Transit",
      "Building energy"
    ]
  },
  {
    id: "bahen-courtyard-food",
    number: "15",
    published: true,
    title: "Bahen Courtyard Sustainable Food Access",
    context: "Toronto, Ontario",
    year: "November 2024",
    type: "Community Design · Team Project",
    url: "projects/bahen-courtyard-food.html",
    cover: "assets/img/projects/bahen-courtyard-food/cover.jpg",
    coverAlt: "The Bahen Centre courtyard with paving, benches and trees between the surrounding buildings",
    coverContain: false,
    summary: "A conceptual design for the University of Toronto Sustainability Office to bring sustainable, accessible food back to the Bahen Centre courtyard after its food outlet closed.",
    facts: [
      "Idea generation",
      "Design selection",
      "Pugh method"
    ]
  }
];
