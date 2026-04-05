let filters = {
  brightness: { value: 100, min: 0, max: 200, unit: "%" },
  saturation: { value: 100, min: 0, max: 200, unit: "%" },
  hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
  blur: { value: 0, min: 0, max: 20, unit: "px" },
  invert: { value: 0, min: 0, max: 100, unit: "%" },
  opacity: { value: 100, min: 0, max: 100, unit: "%" },
  contrast: { value: 100, min: 0, max: 200, unit: "%" },
  grayscale: { value: 0, min: 0, max: 100, unit: "%" },
  sepia: { value: 0, min: 0, max: 100, unit: "%" },
};

const imageCanvas = document.querySelector("#image-canvas")
const imgInput=document.querySelector("#image-input")
const canvasCtx =imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton=document.querySelector("#download-btn")
const presetContainer = document.querySelector(".presets")

let file = null
let image = null




const filtersContainer=document.querySelector(".filters")

function createFilterElement(name,unit="%",value,min,max) {

  const div = document.createElement("div")
  div.classList.add("filter")

  const input = document.createElement("input")
  input.type = "range"
  input.min= min
  input.max= max
  input.value=value
  input.id=name

  const p = document.createElement("p")
  p.innerText = name

  div.appendChild(p)
  div.appendChild(input)

  input.addEventListener("input",(event)=>{
    filters[name].value=input.value
    applyFilters()
  })

  return div

}
function createFilters(){
  Object.keys(filters).forEach((key) => {
    const filterElement = createFilterElement(
      key,
      filters[key].unit,
      filters[key].value,
      filters[key].min,
      filters[key].max
    );

    filtersContainer.appendChild(filterElement);
  });
}
createFilters()
imgInput.addEventListener("change",(event) =>{

  file = event.target.files[0]
  const imagePlaceHolder = document.querySelector(".placeholder");
  imageCanvas.style.display="block"
  imagePlaceHolder.style.display="none"

  const img=new Image()
  img.src=URL.createObjectURL(file)

  img.onload=() => {
  image=img
  const container = document.querySelector(".bottom")
  imageCanvas.width = container.clientWidth
  imageCanvas.height = container.clientHeight
  canvasCtx.drawImage(img, 0, 0, container.clientWidth, container.clientHeight)
}
})
  
function applyFilters(){
  if(!image) return;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)
  
  canvasCtx.filter=`
  brightness(${filters.brightness.value}${filters.brightness.unit})
  contrast(${filters.contrast.value}${filters.contrast.unit})
  saturate(${filters.saturation.value}${filters.saturation.unit})
  hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
  blur(${filters.blur.value}${filters.blur.unit})
  grayscale(${filters.grayscale.value}${filters.grayscale.unit})
  invert(${filters.invert.value}${filters.invert.unit})
  opacity(${filters.opacity.value}${filters.opacity.unit})
  sepia(${filters.sepia.value}${filters.sepia.unit})
  `.trim()

  canvasCtx.drawImage(image, 0, 0, imageCanvas.width, imageCanvas.height)
}

resetButton.addEventListener("click",()=>{
  filters = {
  brightness: { value: 100, min: 0, max: 200, unit: "%" },
  saturation: { value: 100, min: 0, max: 200, unit: "%" },
  exposure: { value: 100, min: 0, max: 200, unit: "%" }, // custom effect if you're handling separately
  hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
  blur: { value: 0, min: 0, max: 20, unit: "px" },
  invert: { value: 0, min: 0, max: 100, unit: "%" },
  opacity: { value: 100, min: 0, max: 100, unit: "%" },
  contrast: { value: 100, min: 0, max: 200, unit: "%" },
  grayscale: { value: 0, min: 0, max: 100, unit: "%" },
  sepia: { value: 0, min: 0, max: 100, unit: "%" },
  };
  applyFilters()
  filtersContainer.innerHTML=""
  createFilters()
  })

 downloadButton.addEventListener("click",() =>{
  const link = document.createElement("a")
  link.download="edited-image.png"
  link.href=imageCanvas.toDataURL()
  link.click()
 })

 const presets = {
  normal: {
    brightness: 100,
    saturation: 100,
    exposure: 100,
    hueRotation: 0,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 100,
    grayscale: 0,
    sepia: 0
  },

  drama: {
    brightness: 90,
    saturation: 120,
    exposure: 95,
    hueRotation: 0,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 160,
    grayscale: 10,
    sepia: 5
  },

  vintage: {
    brightness: 105,
    saturation: 80,
    exposure: 100,
    hueRotation: 10,
    blur: 1,
    invert: 0,
    opacity: 95,
    contrast: 110,
    grayscale: 15,
    sepia: 45
  },

  oldSchool: {
    brightness: 95,
    saturation: 70,
    exposure: 90,
    hueRotation: 15,
    blur: 1,
    invert: 0,
    opacity: 100,
    contrast: 125,
    grayscale: 25,
    sepia: 60
  },

  blackAndWhite: {
    brightness: 100,
    saturation: 0,
    exposure: 100,
    hueRotation: 0,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 130,
    grayscale: 100,
    sepia: 0
  },

  cinematic: {
    brightness: 95,
    saturation: 115,
    exposure: 95,
    hueRotation: 345,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 140,
    grayscale: 5,
    sepia: 10
  },

  coolBlue: {
    brightness: 100,
    saturation: 110,
    exposure: 100,
    hueRotation: 200,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 115,
    grayscale: 0,
    sepia: 0
  },

  warmSunset: {
    brightness: 110,
    saturation: 130,
    exposure: 105,
    hueRotation: 15,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 110,
    grayscale: 0,
    sepia: 20
  },

  moody: {
    brightness: 80,
    saturation: 85,
    exposure: 85,
    hueRotation: 350,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 150,
    grayscale: 20,
    sepia: 10
  },

  dreamy: {
    brightness: 115,
    saturation: 110,
    exposure: 110,
    hueRotation: 5,
    blur: 3,
    invert: 0,
    opacity: 95,
    contrast: 90,
    grayscale: 0,
    sepia: 10
  },

  faded: {
    brightness: 110,
    saturation: 75,
    exposure: 105,
    hueRotation: 0,
    blur: 0,
    invert: 0,
    opacity: 90,
    contrast: 85,
    grayscale: 10,
    sepia: 15
  },

  retroPop: {
    brightness: 110,
    saturation: 150,
    exposure: 105,
    hueRotation: 20,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 135,
    grayscale: 0,
    sepia: 25
  },

  softPastel: {
    brightness: 115,
    saturation: 85,
    exposure: 110,
    hueRotation: 10,
    blur: 1,
    invert: 0,
    opacity: 100,
    contrast: 90,
    grayscale: 5,
    sepia: 8
  },

  horror: {
    brightness: 70,
    saturation: 60,
    exposure: 75,
    hueRotation: 320,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 170,
    grayscale: 35,
    sepia: 5
  },

  neon: {
    brightness: 110,
    saturation: 180,
    exposure: 110,
    hueRotation: 45,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 150,
    grayscale: 0,
    sepia: 0
  },

  frozen: {
    brightness: 105,
    saturation: 90,
    exposure: 100,
    hueRotation: 180,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 120,
    grayscale: 10,
    sepia: 0
  },

  sepiaClassic: {
    brightness: 100,
    saturation: 85,
    exposure: 100,
    hueRotation: 0,
    blur: 0,
    invert: 0,
    opacity: 100,
    contrast: 105,
    grayscale: 10,
    sepia: 80
  },

  invertedArt: {
    brightness: 100,
    saturation: 120,
    exposure: 100,
    hueRotation: 180,
    blur: 0,
    invert: 100,
    opacity: 100,
    contrast: 120,
    grayscale: 0,
    sepia: 0
  }
};

Object.keys(presets).forEach(presetName =>{
  const presetButton = document.createElement("button")
  presetButton.classList.add("btn")
  presetButton.innerText = presetName;
  presetContainer.appendChild(presetButton)

  presetButton.addEventListener('click',()=>{
    const preset=presets[presetName]
    Object.keys(preset).forEach(filterName =>{
      filters[filterName].value=preset[filterName]
    })

    applyFilters()
    filtersContainer.innerHTML=""
    createFilters()
  })
})