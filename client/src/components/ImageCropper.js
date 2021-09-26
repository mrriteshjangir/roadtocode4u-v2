import React from "react";
import Cropper from "cropperjs";
import "cropperjs/dist/cropper.min.css";


class ImageCropper extends React.Component {
  constructor() {
    super();
    this.state = {
      imageDestination: "",
    };
    this.imageElement = React.createRef();
  }

  componentDidMount() {
    const cropper = new Cropper(this.imageElement.current, {
      zoomable: false,
      scalable: false,
      aspectRatio: 1,
      crop: () => {
        const canvas = cropper.getCroppedCanvas();
        this.setState({ imageDestination: canvas.toDataURL("image/png") });
      },
    });
  }

  handleImgChange = () => {
    var croppedImg = this.state.imageDestination;
    var closeIt=false;
    this.props.OnImageCropper(croppedImg,closeIt);
  };
  
  render() {
    return (
      <>
        <div className="relative p-6 flex-auto" style={{ padding: "20px" }}>
          <div class="img-container">
            <img
              class="img-box"
              ref={this.imageElement}
              src={this.props.src}
              alt="Source"
              crossorigin
            />
          </div>
        </div>

        <div className="flex items-center justify-end p-6 border-t border-solid border-blueGray-200 rounded-b py-1 px-1 ">
          <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg mr-1 outline-none focus:outline-none ease-linear transition-all duration-150"
          onClick={this.handleImgChange}
          >
            crop
          </button>
        </div>
      </>
    );
  }
}

export default ImageCropper;
