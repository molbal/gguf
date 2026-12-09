---
title: Ideogram 4.6 GGUF
description: Quantized GGUF build of Ideogram 4.6 for image editing and text-to-image.
outline: [2, 3]
---

# Ideogram 4.6 GGUF

Ideogram 4.6 is a diffusion transformer for image editing. It also works for text-to-image. This page lists the GGUF quants of the dev checkpoint.

<DownloadCard
  href="https://huggingface.co/molbal/Ideogram-4.6-gguf"
  label="Ideogram-4.6-gguf on Hugging Face"
  meta="Hugging Face repository"
/>

## Example output

![Ideogram 4.6 magic prompt text-to-image example](/models/ideogram-4-6-magicprompt-example.webp)

> **Prompt:** a cozy reading nook with a sleeping cat. There is a film-like title saying "Ideogram 4.6 GGUF"

![Ideogram 4.6 Q4_K_M text-to-image example](/models/ideogram-4-6-q4km-example.webp)

## Available Quantizations

File sizes use GiB. Standard GGUF quants are common GGML formats. The CR quants use the custom ConvRot layout and require the `comfyui-gguf-reboot` loader.

| Quant | Type | Size | File |
| --- | --- | ---: | --- |
| Q4_CR_L | Proprietary, `comfyui-gguf-reboot` | 5.19 GiB | [ideogram_4.6_dev-Q4_CR_L.gguf](https://huggingface.co/molbal/Ideogram-4.6-gguf/blob/main/ideogram_4.6_dev-Q4_CR_L.gguf) |
| Q4_K_M | Standard | 6.41 GiB | [ideogram_4.6_dev-Q4_K_M.gguf](https://huggingface.co/molbal/Ideogram-4.6-gguf/blob/main/ideogram_4.6_dev-Q4_K_M.gguf) |
| Q6_K | Standard | 7.77 GiB | [ideogram_4.6_dev-Q6_K.gguf](https://huggingface.co/molbal/Ideogram-4.6-gguf/blob/main/ideogram_4.6_dev-Q6_K.gguf) |
| Q8_CR | Proprietary, `comfyui-gguf-reboot` | 9.23 GiB | [ideogram_4.6_dev-Q8_CR.gguf](https://huggingface.co/molbal/Ideogram-4.6-gguf/blob/main/ideogram_4.6_dev-Q8_CR.gguf) |
| Q8_0 | Standard | 9.73 GiB | [ideogram_4.6_dev-Q8_0.gguf](https://huggingface.co/molbal/Ideogram-4.6-gguf/blob/main/ideogram_4.6_dev-Q8_0.gguf) |

You only need one file. Pick the largest quant that fits your VRAM and RAM budget.

## Inputs and outputs

The model takes a text prompt and, for editing, one or more reference images. It outputs an image.

Prompts work best as structured JSON captions with `high_level_description` and `compositional_deconstruction` fields. The Magic Prompt node in the workflows writes this JSON from a short prompt. For editing, connect the reference image to the Magic Prompt node so it writes edit instructions instead.

## Sampler settings

| Setting | Value |
| --- | --- |
| Steps | 12 |
| Sampler | euler |
| Scheduler | Ideogram4Scheduler, mu 1.25, std 2.25, alpha 0.25 |
| Resolution | 1024x1024 |
| CFG | None. The model runs guidance-free. Use BasicGuider with no negative conditioning. |

## ComfyUI setup

You need ComfyUI core commit [`7f20a415`](https://github.com/comfyanonymous/ComfyUI/commit/7f20a415) or newer, released after v0.47.0. You also need [ComfyUI-GGUF](https://github.com/molbal/ComfyUI-GGUF) release [v26-12-09](https://github.com/molbal/ComfyUI-GGUF/releases/tag/v26-12-09) or newer in `custom_nodes`. That release patches the loader nodes for the Ideogram 4.6 architecture.

Install [comfyui-gguf-reboot](https://registry.comfy.org/publishers/molbal/nodes/comfyui-gguf-reboot) and load the GGUF with its `UnetLoaderGGUFDynamicVRAM` node. The loader nodes give the best performance. Set the CLIP loader type to `ideogram4`.

### Dependencies

Download these files from the upstream release and place them in the ComfyUI model folders.

| Component | File | Folder |
| --- | --- | --- |
| Text encoder | `qwen3vl_8b_int8_convrot.safetensors` from [ideogram-ai/Ideogram-4.6-dev-Comfy](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev-Comfy) | `models/text_encoders/` |
| Magic prompt LoRA | `qwen3vl_8b_ideogram_4.6_magic_prompt_lora_bf16.safetensors` from the same repository | `models/loras/` |
| VAE | `flux2-vae.safetensors` from [Comfy-Org/flux2-dev](https://huggingface.co/Comfy-Org/flux2-dev) | `models/vae/` |

The Magic Prompt node needs a text encoder with the vision tower to read reference images. A text-only quant such as a Qwen3-VL 8B GGUF cannot see images.

### Workflow downloads

Import these JSON files into ComfyUI.

<DownloadCard
  href="../workflows/files/ideogram-4.6-t2i-magic-prompt-gguf.json"
  label="Text-to-image with Magic Prompt"
  meta="JSON file"
/>

<DownloadCard
  href="../workflows/files/ideogram-4.6-t2i-gguf.json"
  label="Text-to-image with your own JSON caption"
  meta="JSON file"
/>

<DownloadCard
  href="../workflows/files/ideogram-4.6-i2i-gguf.json"
  label="Image edit"
  meta="JSON file"
/>

The edit workflow loads an image from `ComfyUI/input/`. Replace the preselected file in the Load Image node with your own image.

## Sources and license

The model is based on [ideogram-ai/Ideogram-4.6-dev](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev). The upstream model uses the [Ideogram 4.6 non-commercial license](https://huggingface.co/ideogram-ai/Ideogram-4.6-dev/blob/main/model_licenses/LICENSE-IDEOGRAM-4-6-NON-COMMERCIAL).
